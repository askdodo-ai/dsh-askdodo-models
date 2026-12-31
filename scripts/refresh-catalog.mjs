import { writeFile } from 'node:fs/promises';
import { CATALOG_URL, selectModels } from '../src/catalog.mjs';

// Maintainer-only, anonymous metadata request. No key, account, chat, or usage endpoint.
const response = await fetch(CATALOG_URL, { signal: AbortSignal.timeout(30_000), redirect: 'error' });
if (!response.ok) throw new Error(`Catalog HTTP ${response.status}`);
const models = selectModels(await response.json());
const snapshot = {
  source: CATALOG_URL,
  retrievedAt: new Date().toISOString(),
  qualification: 'This snapshot describes public catalog metadata only; it does not establish inference availability or successful coding/writing tool turns.',
  models,
};
await writeFile(new URL('../catalog.json', import.meta.url), `${JSON.stringify(snapshot, null, 2)}\n`);
console.log('Updated allowlisted metadata only. Review diff, run npm run build, and qualify changed models before distribution.');
