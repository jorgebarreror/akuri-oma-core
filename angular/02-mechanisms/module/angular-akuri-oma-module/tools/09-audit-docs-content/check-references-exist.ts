#!/usr/bin/env ts-node
/**
 * Tool: check-references-exist
 * en: STEP 09. Verifies every relative path referenced in the module docs
 *     (README.md, docs/**) exists on disk. No dangling references to A3.
 * es: STEP 09. Verifica que toda ruta relativa referenciada en los docs del
 *     módulo existe en disco.
 * USAGE: ts-node check-references-exist.ts <module-root>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';
import * as path from 'path';

const root = process.argv[2];
if (!root) { console.error('USAGE: check-references-exist.ts <module-root>'); process.exit(2); }

const mdFiles: string[] = [];
const walk = (d: string): void => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (!['node_modules', 'dist', 'audits'].includes(e.name)) walk(p); }
    else if (/\.md$/.test(e.name)) mdFiles.push(p);
  }
};
walk(root);

const broken: string[] = [];
for (const f of mdFiles) {
  const c = fs.readFileSync(f, 'utf8');
  const refs = Array.from(c.matchAll(/\(([^)]+\.(?:ts|md|json|html|scss|css))\)/g)).map(m => m[1]);
  for (const r of refs) {
    if (r.startsWith('http') || r.startsWith('#') || r.startsWith('mailto:')) continue;
    const target = path.resolve(path.dirname(f), r);
    if (!fs.existsSync(target)) broken.push(`${f} -> ${r}`);
  }
}

if (broken.length > 0) {
  console.log(`FAIL: doc references non-existent path(s): ${broken.slice(0, 10).join(' | ')}.`);
  process.exit(1);
}
console.log(`PASS: all doc references resolve (${mdFiles.length} md files checked).`);