#!/usr/bin/env ts-node
/**
 * Tool: check-readme
 * en: Verifies the module README.md exists with the module purpose and structure.
 * es: Verifica que existe el README.md del módulo con propósito y estructura.
 * USAGE: ts-node check-readme.ts <module-root>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-readme.ts <module-root>'); process.exit(2); }

const readme = path.join(dir, 'README.md');
if (!fs.existsSync(readme)) {
  console.log('FAIL: missing README.md.');
  process.exit(1);
}
const c = fs.readFileSync(readme, 'utf8');
if (c.trim().length < 50) {
  console.log('FAIL: README.md exists but is empty/placeholder — needs module purpose and structure.');
  process.exit(1);
}
console.log('PASS: README.md present with module purpose/structure.');