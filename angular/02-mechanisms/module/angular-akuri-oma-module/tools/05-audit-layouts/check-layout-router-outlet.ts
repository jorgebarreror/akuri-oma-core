#!/usr/bin/env ts-node
/**
 * Tool: check-layout-router-outlet
 * en: STEP 05. Verifies every LAYOUT under shared/layouts owns a <router-outlet>.
 *     A layout is a page-with-layout: the ONLY artifact allowed to render the
 *     outlet. Deterministic.
 * es: STEP 05. Verifica que cada LAYOUT bajo shared/layouts posee un
 *     <router-outlet>. Un layout es una página-con-layout: el único artefacto
 *     autorizado a renderizar el outlet.
 * USAGE: ts-node check-layout-router-outlet.ts <layouts-dir>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-layout-router-outlet.ts <layouts-dir>'); process.exit(2); }
if (!fs.existsSync(dir)) {
  console.log(`FAIL: layouts dir does not exist: ${dir}`);
  process.exit(1);
}

const bad: string[] = [];
for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
  if (!e.isDirectory()) continue;
  const files: string[] = [];
  const walk = (d: string): void => {
    for (const x of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, x.name);
      if (x.isDirectory()) { if (x.name !== 'node_modules' && x.name !== 'docs') walk(p); }
      else if (/\.ts$/.test(x.name) && !x.name.endsWith('.spec.ts')) files.push(p);
    }
  };
  walk(path.join(dir, e.name));
  const hasOutlet = files.some(f => /<router-outlet\s*\/?>/.test(fs.readFileSync(f, 'utf8')));
  if (!hasOutlet) bad.push(e.name);
}

if (bad.length > 0) {
  console.log(`FAIL: layout(s) missing <router-outlet>: ${bad.join(', ')}.`);
  process.exit(1);
}
console.log('PASS: every layout owns a <router-outlet>.');