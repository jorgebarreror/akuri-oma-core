#!/usr/bin/env ts-node
/**
 * Tool: check-audits-dated
 * en: STEP 06/10. Verifies docs/audits/ contains only dated run folders —
 *     audit-YYYYMMDD-HHMMSS/ — no legacy folders (prev/, phase-*, build-*).
 * es: STEP 06/10. Verifica que docs/audits/ contiene solo carpetas con fecha.
 * USAGE: ts-node check-audits-dated.ts <audits-dir>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = no audits/ (valid)
 */
import * as fs from 'fs';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-audits-dated.ts <audits-dir>'); process.exit(2); }
if (!fs.existsSync(dir)) { console.log('PASS: no docs/audits/ — no audits yet (valid).'); process.exit(0); }

const RUN_RE = /^audit-\d{8}-\d{6}$/;
const bad = fs.readdirSync(dir, { withFileTypes: true })
  .filter(e => e.isDirectory())
  .map(e => e.name)
  .filter(n => !RUN_RE.test(n));

if (bad.length > 0) {
  console.log(`FAIL: non-dated folder(s) in docs/audits/: ${bad.join(', ')} — expected audit-YYYYMMDD-HHMMSS/.`);
  process.exit(1);
}
console.log('PASS: only dated run folders (audit-YYYYMMDD-HHMMSS).');