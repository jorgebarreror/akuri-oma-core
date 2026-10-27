#!/usr/bin/env ts-node
/** Tool: check-audit-summary — STEP 05. Verifies the latest run under docs/reports/ has a
 *  complete report: latest-stage1.json + gate-stage1.json with an explicit PASS verdict, and
 *  a 00-summary.md rendered by the how-to builder. EXIT 0=PASS, 1=FAIL, 2=usage. */
import * as fs from 'fs';
import * as path from 'path';
import { reportsDir } from '../lib/common';

const pageRoot = process.argv[2];
if (!pageRoot) { console.error('USAGE: check-audit-summary.ts <pageRoot>'); process.exit(2); }

const rd = reportsDir(pageRoot);
let failed = false;
const need = ['gate-stage1.json', 'latest-stage1.json'];
for (const f of need) {
  if (!fs.existsSync(path.join(rd, f))) { console.log(`FAIL: missing ${f} under ${rd}`); failed = true; }
}
try {
  const gate = JSON.parse(fs.readFileSync(path.join(rd, 'gate-stage1.json'), 'utf8'));
  if (gate?.verdict !== 'PASS') { console.log(`FAIL: Stage-1 gate verdict is ${gate?.verdict} (expected PASS).`); failed = true; }
} catch { console.log('FAIL: gate-stage1.json unreadable.'); failed = true; }
if (!fs.existsSync(path.join(rd, '00-summary.md'))) {
  console.log(`FAIL: no 00-summary.md rendered under ${rd} — run the how-to-report builder.`);
  failed = true;
}
console.log(failed ? 'SUMMARY: report incomplete.' : `SUMMARY: Stage-1 report complete under ${rd}.`);
process.exit(failed ? 1 : 0);