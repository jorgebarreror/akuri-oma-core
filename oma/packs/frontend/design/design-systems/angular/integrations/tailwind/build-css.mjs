// build-css.mjs — compile the standalone DS base with PostCSS + Tailwind 4.
// No Angular, no app: `node tools/build-css.mjs` -> dist/design.css
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';
import tailwind from '@tailwindcss/postcss';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..');
const input = resolve(ROOT, 'standalone.css');

const css = readFileSync(input, 'utf8');
const result = await postcss([tailwind()]).process(css, { from: input });
mkdirSync(resolve(ROOT, 'dist'), { recursive: true });
writeFileSync(resolve(ROOT, 'dist/design.css'), result.css);
console.log(`WROTE dist/design.css (${result.css.length} bytes)`);
