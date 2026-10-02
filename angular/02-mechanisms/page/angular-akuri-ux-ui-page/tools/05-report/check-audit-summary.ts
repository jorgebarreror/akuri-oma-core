#!/usr/bin/env ts-node
/** Tool: check-audit-summary — STEP 05. Verifies the latest run under docs/reports/ has a
 *  complete report: gate-stage2.json + latest-stage2.json with PASS verdict, and a
 *  00-summary.md rendered by the how-to builder. EXIT 0=PASS, 1=FAIL, 2=usage. */
import * as fs from 'fs';
import * as path from 'path';
import { reportsDir } from '../lib/common';

const pageRoot = process.argv[2];
if (!pageRoot) { console.error('USAGE: check-audit-summary.ts <pageRoot>'); process.exit(2); }

const rd = reportsDir(pageRoot);
let failed = false;
for (const f of ['gate-stage2.json', 'latest-stage2.json']) {
  if (!fs.existsSync(path.join(rd, f))) { console.log(`FAIL: missing ${f} under ${rd}`); failed = true; }
}
try {
  const gate = JSON.parse(fs.readFileSync(path.join(rd, 'gate-stage2.json'), 'utf8'));
  if (gate?.verdict !== 'PASS') { console.log(`FAIL: Stage-2 gate verdict is ${gate?.verdict} (expected PASS).`); failed = true; }
} catch { console.log('FAIL: gate-stage2.json unreadable.'); failed = true; }
if (!fs.existsSync(path.join(rd, '00-summary.md'))) {
  console.log(`FAIL: no 00-summary.md rendered under ${rd} — run the how-to-report builder.`);
  failed = true;
}
console.log(failed ? 'SUMMARY: report incomplete.' : `SUMMARY: Stage-2 report complete under ${rd}.`);
process.exit(failed ? 1 : 0);