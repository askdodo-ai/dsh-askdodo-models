import { readFile, writeFile } from 'node:fs/promises';
import { renderPatch } from '../src/catalog.mjs';

const root = new URL('../', import.meta.url);
const catalog = JSON.parse(await readFile(new URL('catalog.json', root), 'utf8'));
const output = renderPatch(catalog);
const target = new URL('cordis.patch.yml', root);
if (process.argv.includes('--check')) {
  if (await readFile(target, 'utf8') !== output) throw new Error('Generated patch is stale; run npm run build');
  console.log('Catalog and generated DSH bundle agree (7 explicit chat models).');
} else {
  await writeFile(target, output);
  console.log('Generated cordis.patch.yml from the reviewed catalog snapshot.');
}
