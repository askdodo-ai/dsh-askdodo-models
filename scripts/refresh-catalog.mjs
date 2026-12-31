import { writeFile } from 'node:fs/promises';
import { CATALOG_URL, selectModels } from '../src/catalog.mjs';
import { catalogEntries, readPublicCatalog } from '../src/refresh.mjs';

// Maintainer-only, anonymous metadata request. No key, account, chat, or usage endpoint.
const body = await readPublicCatalog(new AbortController().signal);
catalogEntries(body);
const models = selectModels(body);
const snapshot = {
  source: CATALOG_URL,
  retrievedAt: new Date().toISOString(),
  qualification: 'This snapshot describes public catalog metadata only; it does not establish inference availability or successful coding/writing tool turns.',
  catalogIds: body.data.map(({ id }) => id),
  models,
};
await writeFile(new URL('../catalog.json', import.meta.url), `${JSON.stringify(snapshot, null, 2)}\n`);
console.log('Updated allowlisted metadata only. Review diff, run npm run build, and qualify changed models before distribution.');
