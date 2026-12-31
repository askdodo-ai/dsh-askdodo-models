import { CATALOG_URL, MODEL_IDS, catalogToken, selectModels } from './catalog.mjs';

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
  const reject = async (code) => { await response.body?.cancel().catch(() => {}); throw new Error(code); };
  if (!response.ok) return reject('CATALOG_HTTP');
  if (!response.headers.get('content-type')?.includes('application/json')) return reject('CATALOG_FORMAT');
  if (Number(response.headers.get('content-length')) > MAX_CATALOG_BYTES) return reject('CATALOG_SIZE');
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

// A removal requires a plausibly complete catalog (at least 80% of the reviewed list), a consistent
// changed revision, and the same missing IDs in a second observation after five minutes.
// When all seven IDs are present, their valid metadata can refresh without relying on unrelated IDs.
export function catalogEntries(response) {
  if (response?.object !== 'list' || !Array.isArray(response.data) || !response.data.length || response.data.length > 2048) throw new Error('CATALOG_FORMAT');
  const entries = new Map();
  const revisions = new Set();
  for (const entry of response.data) {
    if (!catalogToken(entry?.id) || entries.has(entry.id)) throw new Error('CATALOG_FORMAT');
    if (!catalogToken(entry.dodo?.catalog_revision)) throw new Error('CATALOG_REVISION');
    entries.set(entry.id, entry);
    revisions.add(entry.dodo.catalog_revision);
  }
  if (revisions.size !== 1) throw new Error('CATALOG_REVISION');
  return { entries, revision: [...revisions][0] };
}

export function inspectCatalog(response, baseline, current, pending, now) {
  const { entries, revision } = catalogEntries(response);
  if (!baseline.catalogIds?.length) throw new Error('CATALOG_BASELINE');
  const available = MODEL_IDS.filter((id) => entries.has(id));
  // Validate every present allowlisted entry before committing any changes.
  const models = selectModels(response, available);
  if (!models.length) throw new Error('CATALOG_EMPTY');
  const missing = MODEL_IDS.filter((id) => !entries.has(id));
  if (!missing.length) return { models, revision, pending: undefined, retired: [] };
  if (entries.size < Math.ceil(baseline.catalogIds.length * 0.8)) throw new Error('CATALOG_PARTIAL');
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
