#!/usr/bin/env ts-node
/**
 * Tool: check-run-summary — STEP 06. Verifies the latest dated run folder under
 * <pageRoot>/docs/reports/ has a complete 00-summary.md (STEPS 01-06).
 * USAGE: ts-node check-run-summary.ts <pageRoot>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage
 */
import * as fs from 'fs';
import * as path from 'path';

const pageRoot = process.argv[2];
if (!pageRoot) { console.error('USAGE: check-run-summary.ts <pageRoot>'); process.exit(2); }

const reports = path.join(pageRoot, 'docs', 'reports');
if (!fs.existsSync(reports)) { console.log('FAIL: <pageRoot>/docs/reports/ missing.'); process.exit(1); }

const RUN_RE = /^report-\d{8}-\d{6}$/;
const runs = fs.readdirSync(reports, { withFileTypes: true })
  .filter(e => e.isDirectory() && RUN_RE.test(e.name)).map(e => e.name).sort();
if (runs.length === 0) { console.log('FAIL: no dated run folder (report-YYYYMMDD-HHMMSS).'); process.exit(1); }

const latest = runs[runs.length - 1];
const summary = path.join(reports, latest, '00-summary.md');
if (!fs.existsSync(summary)) { console.log(`FAIL: ${latest}/00-summary.md missing.`); process.exit(1); }

const c = fs.readFileSync(summary, 'utf8');
const prompts = ['STEP 01', 'STEP 02', 'STEP 03', 'STEP 04', 'STEP 05', 'STEP 06'];
const missing = prompts.filter(s => !c.includes(s));
if (missing.length) { console.log(`FAIL: complete summary missing steps: ${missing.join(', ')}.`); process.exit(1); }
console.log(`PASS: latest run ${latest}/00-summary.md complete (STEPS 01-06).`);
