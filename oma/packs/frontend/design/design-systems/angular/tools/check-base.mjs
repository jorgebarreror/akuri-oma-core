// check-base.mjs — assert the built DS base is a real, standard-compliant stylesheet.
// Run after build-css.mjs (npm run check does both).
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
let css = '';
try {
  css = readFileSync(resolve(ROOT, 'dist/design.css'), 'utf8');
} catch {
  console.log('FAIL: dist/design.css missing — run `npm run build`');
  process.exit(2);
}

const need = [
  ['token source', '--ds-color-brand-primary'],
  ['canonical contract', '--color-accent'],
  ['utility .bg-accent', '.bg-accent'],
  ['utility .bg-surface', '.bg-surface'],
  ['utility .text-fg', '.text-fg'],
  ['utility .text-muted', '.text-muted'],
  ['utility .bg-bg', '.bg-bg'],
];
const forbidden = ['.bg-slate-800', '.text-indigo-600', '.border-emerald-200', '.text-amber-500'];

let fail = 0;
for (const [label, s] of need) {
  if (css.includes(s)) console.log(`PASS: ${label} present`);
  else { console.log(`FAIL: ${label} missing (${s})`); fail++; }
}
for (const s of forbidden) {
  if (css.includes(s)) { console.log(`FAIL: raw Tailwind palette leaked (${s})`); fail++; }
}
console.log(fail === 0 ? 'PASS: design base is standard-compliant' : `FAIL: ${fail} issue(s)`);
process.exit(fail === 0 ? 0 : 1);
