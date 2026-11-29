#!/usr/bin/env ts-node
/**
 * Tool: check-info-canonical
 * en: Verifies the canonical docs exist in docs/info/:
 *     01-purpose.md, 02-strategies.md, 03-capabilities.md, 04-coherence.md,
 *     05-warnings.md (approved exceptions). Missing = CRITICAL.
 * es: Verifica que existen los documentos canónicos en docs/info/.
 * USAGE: ts-node check-info-canonical.ts <info-dir>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = no docs/info (valid)
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-info-canonical.ts <info-dir>'); process.exit(2); }
if (!fs.existsSync(dir)) { console.log('PASS: no docs/info/ — valid.'); process.exit(0); }

const REQUIRED = ['01-purpose.md', '02-strategies.md', '03-capabilities.md', '04-coherence.md', '05-warnings.md'];
const present = fs.readdirSync(dir).filter(f => f.endsWith('.md'));
const missing = REQUIRED.filter(r => !present.includes(r));

if (missing.length > 0) {
  console.log(`FAIL: missing canonical doc(s): ${missing.join(', ')}.`);
  process.exit(1);
}
console.log('PASS: canonical docs present (01-purpose, 02-strategies, 03-capabilities, 04-coherence, 05-warnings).');