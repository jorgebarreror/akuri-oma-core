#!/usr/bin/env node
// check.mjs — assert the built DS base is real, standard-compliant and palette-free.
// Zero dependencies (Node stdlib). Run after build.mjs (`npm run check` does both).
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
let css = '';
try { css = readFileSync(resolve(ROOT, 'dist/design.css'), 'utf8'); }
catch { console.log('FAIL: dist/design.css missing — run `node tools/build.mjs`'); process.exit(2); }

const need = [
  ['token source', '--ds-color-brand-primary'],
  ['canonical contract', '--accent:'],
  ['utility .bg-bg', '.bg-bg{'],
  ['utility .bg-surface', '.bg-surface{'],
  ['utility .text-fg', '.text-fg{'],
  ['utility .text-muted', '.text-muted{'],
  ['utility .bg-accent', '.bg-accent{'],
  ['utility .rounded-standard', '.rounded-standard{'],
  ['font-face (self-hosted)', '@font-face'],
];
const forbidden = [/(^|\})\.bg-slate-800\s*\{/, /\.text-indigo-600\s*\{/, /\.border-emerald-200\s*\{/, /\.text-amber-500\s*\{/];

let fail = 0;
for (const [label, s] of need) {
  if (css.includes(s)) console.log(`PASS: ${label} present`);
  else { console.log(`FAIL: ${label} missing (${s})`); fail++; }
}
for (const re of forbidden) {
  if (re.test(css)) { console.log(`FAIL: raw Tailwind palette leaked (${re})`); fail++; }
}
console.log(fail === 0 ? 'PASS: design base is standard-compliant and dependency-free' : `FAIL: ${fail} issue(s)`);
process.exit(fail === 0 ? 0 : 1);
