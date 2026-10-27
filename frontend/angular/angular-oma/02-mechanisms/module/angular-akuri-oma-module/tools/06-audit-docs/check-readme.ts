#!/usr/bin/env ts-node
/**
 * Tool: check-readme
 * en: STEP 06. Verifies the module root has a non-empty README.md.
 * es: STEP 06. Verifica que la raíz del módulo tiene README.md no vacío.
 * USAGE: ts-node check-readme.ts <module-root>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';
import * as path from 'path';

const root = process.argv[2];
if (!root) { console.error('USAGE: check-readme.ts <module-root>'); process.exit(2); }

const readme = path.join(root, 'README.md');
if (!fs.existsSync(readme)) {
  console.log('FAIL: missing README.md.');
  process.exit(1);
}
if (fs.readFileSync(readme, 'utf8').trim() === '') {
  console.log('FAIL: README.md is empty.');
  process.exit(1);
}
console.log('PASS: README.md present.');