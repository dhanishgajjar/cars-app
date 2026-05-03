import { readFileSync, writeFileSync } from 'node:fs';

const file = 'node_modules/govuk-frontend/dist/govuk/govuk-frontend.min.css';
const original = readFileSync(file, 'utf8');
const patched = original.replace(/screen\\0 and /g, 'not all and ');

if (original !== patched) {
  writeFileSync(file, patched);
  console.log('patch-govuk: stripped IE-only media queries');
}
