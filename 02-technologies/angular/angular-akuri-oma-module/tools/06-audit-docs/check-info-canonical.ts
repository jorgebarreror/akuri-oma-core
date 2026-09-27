#!/usr/bin/env ts-node
/**
 * Tool: check-info-canonical
 * en: STEP 06. Verifies docs/info/ contains the 4 canonical docs:
 *     01-purpose.md, 02-strategies.md, 03-capabilities.md, 04-coherence.md.
 * es: STEP 06. Verifica que docs/info/ contiene los 4 documentos canónicos.
 * USAGE: ts-node check-info-canonical.ts <docs-info-dir>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-info-canonical.ts <docs-info-dir>'); process.exit(2); }

const canonical = ['01-purpose.md', '02-strategies.md', '03-capabilities.md', '04-coherence.md'];
const missing = canonical.filter(f => !fs.existsSync(path.join(dir, f)));
if (missing.length > 0) {
  console.log(`FAIL: missing canonical doc(s): ${missing.join(', ')}.`);
  process.exit(1);
}
console.log('PASS: docs/info/ is canonical (01-04).');