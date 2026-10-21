#!/usr/bin/env ts-node
/**
 * Tool: check-page-no-router-outlet
 * en: STEP 03. Verifies a PAGE does NOT render <router-outlet>. Only LAYOUTS
 *     own the router-outlet. A page renders embedded inside a layout.
 * es: STEP 03. Verifica que una PÁGINA no renderiza <router-outlet>. Solo los
 *     LAYOUTS poseen el router-outlet; las páginas van embebidas en un layout.
 * USAGE: ts-node check-page-no-router-outlet.ts <page-folder>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';
import * as path from 'path';

const folder = process.argv[2];
if (!folder) { console.error('USAGE: check-page-no-router-outlet.ts <page-folder>'); process.exit(2); }

const files: string[] = [];
const walk = (d: string): void => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (e.name !== 'node_modules' && e.name !== 'docs') walk(p); }
    else if (/\.ts$/.test(e.name) && !e.name.endsWith('.spec.ts')) files.push(p);
  }
};
walk(folder);

const hits = files.filter(f => {
  const c = fs.readFileSync(f, 'utf8');
  return /<router-outlet\s*\/?>/.test(c) || /RouterOutlet/.test(c);
});

if (hits.length > 0) {
  console.log(`FAIL: page renders <router-outlet> in: ${hits.join(', ')}. Only layouts own the outlet.`);
  process.exit(1);
}
console.log('PASS: page does not render <router-outlet>.');