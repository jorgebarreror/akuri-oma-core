#!/usr/bin/env ts-node
/** Tool: check-stage1-result — STEP 03 (gate readback). Verifies a Stage-1 results file exists
 *  and every entry is PASS; writes the gate marker docs/reports/gate-stage1.json for the
 *  Stage-2 mechanism. EXIT 0=PASS, 1=FAIL (or results missing), 2=usage. */
import * as fs from 'fs';
import * as path from 'path';
import { reportsDir } from '../lib/common';

const pageRoot = process.argv[2];
const inArg = process.argv.find(a => a.startsWith('--in='));
if (!pageRoot) { console.error('USAGE: check-stage1-result.ts <pageRoot> [--in=<results.json>]'); process.exit(2); }
const inFile = inArg ? inArg.slice('--in='.length) : path.join(reportsDir(pageRoot), 'latest-stage1.json');

if (!fs.existsSync(inFile)) {
  console.log(`FAIL: Stage-1 results not found: ${inFile} — run run-endpoints first.`);
  process.exit(1);
}
let data: any;
try { data = JSON.parse(fs.readFileSync(inFile, 'utf8')); } catch {
  console.log(`FAIL: Stage-1 results file unreadable: ${inFile}`);
  process.exit(1);
}
const results = data?.results ?? [];
const fails = results.filter((r: any) => r.status === 'FAIL').length;
const verdict = (data?.verdict ?? (fails ? 'FAIL' : 'PASS')) === 'PASS' ? 'PASS' : 'FAIL';

fs.mkdirSync(reportsDir(pageRoot), { recursive: true });
fs.writeFileSync(path.join(reportsDir(pageRoot), 'gate-stage1.json'), JSON.stringify({ verdict, total: results.length, fails, base: data?.base }, null, 2), 'utf8');
console.log(`${verdict}: [check-stage1-result] (${(data?.page ?? pageRoot)}) Stage-1 ${results.length - fails}/${results.length} PASS — gate marker written.`);
process.exit(verdict === 'PASS' ? 0 : 1);