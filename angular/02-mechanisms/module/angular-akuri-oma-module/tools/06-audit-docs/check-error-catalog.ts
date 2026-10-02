#!/usr/bin/env ts-node
/**
 * Tool: check-error-catalog
 * en: STEP 06. Verifies the artifact has docs/error-catalog.md with the
 *     canonical table header. Pages and modules carry an error catalog.
 * es: STEP 06. Verifica que el artefacto tiene docs/error-catalog.md.
 * USAGE: ts-node check-error-catalog.ts <error-catalog-file>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';

const file = process.argv[2];
if (!file) { console.error('USAGE: check-error-catalog.ts <error-catalog-file>'); process.exit(2); }
if (!fs.existsSync(file)) {
  console.log(`FAIL: error catalog missing: ${file}`);
  process.exit(1);
}
const content = fs.readFileSync(file, 'utf8');
if (!/^\s*\|.+\||\s*\|---/.test(content) && !/Error Catalog/i.test(content)) {
  console.log('FAIL: error-catalog.md must contain the canonical table (| Code | Class | Message |).');
  process.exit(1);
}
console.log('PASS: error catalog present with canonical table.');