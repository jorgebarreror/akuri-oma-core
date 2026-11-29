#!/usr/bin/env ts-node
/**
 * Tool: check-info-prefix
 * en: Verifies every docs/info/ doc uses the canonical numeric prefix (NN-).
 * es: Verifica que cada documento en docs/info/ usa el prefijo numérico canónico (NN-).
 * USAGE: ts-node check-info-prefix.ts <info-dir>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = no docs/info (valid)
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-info-prefix.ts <info-dir>'); process.exit(2); }
if (!fs.existsSync(dir)) { console.log('PASS: no docs/info/ — valid.'); process.exit(0); }

const bad = fs.readdirSync(dir)
  .filter(f => f.endsWith('.md'))
  .filter(f => !/^\d{2}-/.test(f));

if (bad.length > 0) {
  console.log(`FAIL: non-canonical name(s): ${bad.join(', ')} (expected NN- prefix).`);
  process.exit(1);
}
console.log('PASS: canonical numeric prefix (NN-) on every info doc.');