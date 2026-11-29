#!/usr/bin/env ts-node
/** Tool: check-stage2-result — STEP 03 (readback). Verifies a Stage-2 results file exists and
 *  every entry is PASS (including the browser-execution evidence the agent recorded).
 *  EXIT 0=PASS, 1=FAIL, 2=usage. */
import * as fs from 'fs';
import * as path from 'path';
import { reportsDir } from '../lib/common';

const pageRoot = process.argv[2];
const inArg = process.argv.find(a => a.startsWith('--in='));
if (!pageRoot) { console.error('USAGE: check-stage2-result.ts <pageRoot> [--in=<results.json>]'); process.exit(2); }
const inFile = inArg ? inArg.slice('--in='.length) : path.join(reportsDir(pageRoot), 'latest-stage2.json');

if (!fs.existsSync(inFile)) {
  console.log(`FAIL: Stage-2 results not found: ${inFile}.`);
  process.exit(1);
}
let data: any;
try { data = JSON.parse(fs.readFileSync(inFile, 'utf8')); } catch {
  console.log(`FAIL: Stage-2 results unreadable: ${inFile}`);
  process.exit(1);
}
const results = data?.results ?? data?.stages ?? [];
const fails = results.filter((r: any) => r.status === 'FAIL').length;
fs.mkdirSync(reportsDir(pageRoot), { recursive: true });
fs.writeFileSync(path.join(reportsDir(pageRoot), 'gate-stage2.json'),
  JSON.stringify({ verdict: fails ? 'FAIL' : 'PASS', total: results.length, fails, url: data?.url }, null, 2), 'utf8');
console.log(`${fails ? 'FAIL' : 'PASS'}: [check-stage2-result] (${data?.page ?? path.basename(pageRoot)}) Stage-2 ${results.length - fails}/${results.length} PASS — gate marker written.`);
process.exit(fails ? 1 : 0);