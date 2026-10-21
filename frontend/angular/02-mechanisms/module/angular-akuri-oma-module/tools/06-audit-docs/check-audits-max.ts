#!/usr/bin/env ts-node
/**
 * Tool: check-audits-max
 * en: STEP 06/10. Verifies at most 3 dated run folders are kept in docs/audits/
 *     (oldest pruned/deleted — never archived).
 * es: STEP 06/10. Verifica que se conservan como máximo 3 carpetas fechadas.
 * USAGE: ts-node check-audits-max.ts <audits-dir>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = no audits/ (valid)
 */
import * as fs from 'fs';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-audits-max.ts <audits-dir>'); process.exit(2); }
if (!fs.existsSync(dir)) { console.log('PASS: no docs/audits/ (valid).'); process.exit(0); }

const RUN_RE = /^audit-\d{8}-\d{6}$/;
const runs = fs.readdirSync(dir, { withFileTypes: true })
  .filter(e => e.isDirectory() && RUN_RE.test(e.name))
  .length;

if (runs > 3) {
  console.log(`FAIL: too many audit snapshots (${runs}); keep at most 3.`);
  process.exit(1);
}
console.log(`PASS: ${runs}/3 dated run folder(s) kept.`);