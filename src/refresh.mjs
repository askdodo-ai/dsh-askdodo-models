import { CATALOG_URL, MODEL_IDS, selectModels } from './catalog.mjs';

export const REFRESH_INTERVAL_MS = 30 * 60_000;
export const REMOVAL_CONFIRM_MS = 5 * 60_000;
const MAX_CATALOG_BYTES = 2 * 1024 * 1024;

// Fixed URL and no credential access. Reject redirects and bound body size before JSON parsing.
export async function readPublicCatalog(signal) {
  const response = await fetch(CATALOG_URL, {
    method: 'GET', credentials: 'omit', redirect: 'error',
    signal: AbortSignal.any([signal, AbortSignal.timeout(15_000)]),
    headers: { accept: 'application/json' },
  });
  if (!response.ok) throw new Error('CATALOG_HTTP');
  if (!response.headers.get('content-type')?.includes('application/json')) throw new Error('CATALOG_FORMAT');
  if (Number(response.headers.get('content-length')) > MAX_CATALOG_BYTES) throw new Error('CATALOG_SIZE');
  const reader = response.body?.getReader();
  if (!reader) throw new Error('CATALOG_FORMAT');
  const chunks = [];
  let length = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > MAX_CATALOG_BYTES) throw new Error('CATALOG_SIZE');
      chunks.push(value);
    }
  } finally {
    await reader.cancel().catch(() => {});
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

// A removal is conservative: all non-allowlist anchors from the reviewed full catalog must remain,
// revisions must be present and consistent, and a changed revision must repeat after five minutes.
// If the service changes its list format or removes anchors, keep the previous catalog for review.
export function inspectCatalog(response, baseline, current, pending, now) {
  if (response?.object !== 'list' || !Array.isArray(response.data) || !response.data.length) throw new Error('CATALOG_FORMAT');
  const entries = new Map();
  const revisions = new Set();
  for (const entry of response.data) {
    if (typeof entry?.id !== 'string' || !entry.id || entries.has(entry.id)) throw new Error('CATALOG_FORMAT');
    if (typeof entry.dodo?.catalog_revision !== 'string' || !entry.dodo.catalog_revision) throw new Error('CATALOG_REVISION');
    entries.set(entry.id, entry);
    revisions.add(entry.dodo.catalog_revision);
  }
  if (revisions.size !== 1) throw new Error('CATALOG_REVISION');
  if (!baseline.catalogIds?.length) throw new Error('CATALOG_BASELINE');
  const anchors = baseline.catalogIds.filter((id) => !MODEL_IDS.includes(id));
  if (!anchors.length || anchors.some((id) => !entries.has(id))) throw new Error('CATALOG_PARTIAL');
  const revision = [...revisions][0];
  const available = MODEL_IDS.filter((id) => entries.has(id));
  // Validate every present allowlisted entry before committing any changes.
  const models = selectModels(response, available);
  if (!models.length) throw new Error('CATALOG_EMPTY');
  const missing = MODEL_IDS.filter((id) => !entries.has(id));
  if (!missing.length) return { models, revision, pending: undefined, retired: [] };
  const priorRevision = current.revision;
  if (revision === priorRevision && missing.every((id) => !current.models.some((model) => model.id === id))) {
    return { models, revision, pending: undefined, retired: missing };
  }
  if (revision === priorRevision && missing.some((id) => current.models.some((model) => model.id === id))) {
    throw new Error('CATALOG_PARTIAL');
  }
  const signature = JSON.stringify([revision, missing]);
  if (pending?.signature !== signature) return { pending: { signature, firstSeen: now }, candidateMissing: missing };
  if (now - pending.firstSeen < REMOVAL_CONFIRM_MS) return { pending, candidateMissing: missing };
  return { models, revision, pending: undefined, retired: missing };
}
