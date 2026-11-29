#!/usr/bin/env ts-node
/**
 * Tool: check-no-cross-module-imports
 * en: STEP 04. Verifies the module does not import from another module's
 *     folder (src/app/modules/<other>/). Shared elements shared across modules
 *     must live in shared/layouts or shared/design, never module-to-module.
 * es: STEP 04. Verifica que el módulo no importa de otro módulo. El código
 *     compartido entre módulos vive en shared/, no módulo-a-módulo.
 * USAGE: ts-node check-no-cross-module-imports.ts <module-root>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';
import * as path from 'path';

const root = process.argv[2];
if (!root) { console.error('USAGE: check-no-cross-module-imports.ts <module-root>'); process.exit(2); }

const files: string[] = [];
const walk = (d: string): void => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (!['node_modules', 'docs', 'dist'].includes(e.name)) walk(p); }
    else if (/\.ts$/.test(e.name)) files.push(p);
  }
};
walk(root);

const hits: string[] = [];
for (const f of files) {
  const c = fs.readFileSync(f, 'utf8');
  const imports = Array.from(c.matchAll(/from\s+['"](\.[^'"]+|@?[^'"]*)['"]/g)).map(m => m[1]);
  for (const imp of imports) {
    if (/modules\/[a-z0-9-]+\//.test(imp) || /\.\.\/modules\//.test(imp)) hits.push(`${f} -> ${imp}`);
  }
}

if (hits.length > 0) {
  console.log(`FAIL: cross-module import(s): ${hits.slice(0, 10).join(' | ')}.`);
  process.exit(1);
}
console.log('PASS: no cross-module imports.');