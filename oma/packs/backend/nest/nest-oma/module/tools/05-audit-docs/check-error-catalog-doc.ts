#!/usr/bin/env ts-node
/**
 * Tool: check-error-catalog
 * en: Verifies docs/error-catalog.md exists — the ONLY file allowed in the docs/ root.
 * es: Verifica que docs/error-catalog.md existe — el único archivo permitido en la raíz de docs/.
 * USAGE: ts-node check-error-catalog.ts <docs-dir>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-error-catalog.ts <docs-dir>'); process.exit(2); }
if (!fs.existsSync(dir)) { console.log('FAIL: docs/ folder missing — error-catalog.md required.'); process.exit(1); }

const catalog = path.join(dir, 'error-catalog.md');
if (!fs.existsSync(catalog)) {
  console.log('FAIL: missing docs/error-catalog.md.');
  process.exit(1);
}
console.log('PASS: docs/error-catalog.md present.');