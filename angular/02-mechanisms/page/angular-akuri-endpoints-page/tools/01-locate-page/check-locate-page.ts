#!/usr/bin/env ts-node
/** Tool: check-locate-page — STEP 01 (endpoints). Verifies the page orchestrator exists,
 *  the page is non-empty, and — HARD ENTRY for endpoint evaluation — the page declares a
 *  data-service layer (business/data/*.ts) whose endpoint contracts are the audit subject.
 *  A page with NO data-services has nothing to evaluate at endpoint level → ABORT.
 *  EXIT 0=PASS, 1=FAIL, 2=usage. */
import * as fs from 'fs';
import * as path from 'path';
import { loadPage, dataServices } from '../lib/common';

const pageRoot = process.argv[2];
if (!pageRoot) { console.error('USAGE: check-locate-page.ts <pageRoot>'); process.exit(2); }

const stem = path.basename(pageRoot);
const orchestrator = path.join(pageRoot, stem + '.page.ts');
let failed = false;

if (!fs.existsSync(orchestrator)) {
  console.log(`FAIL: page orchestrator missing: ${orchestrator}`);
  failed = true;
}
if (fs.readdirSync(pageRoot).length === 0) {
  console.log(`FAIL: ${pageRoot} is empty. Nothing to audit.`);
  failed = true;
}

const ds = dataServices(loadPage(pageRoot));
if (ds.length === 0) {
  console.log(`FAIL: no data-services under business/data/ — nothing to evaluate at endpoint level (Stage 1). ABORT.`);
  failed = true;
} else {
  console.log(`PASS: ${ds.length} data-service(s) declared: ${ds.map(d => path.basename(d.rel)).join(', ')}.`);
}

if (failed) process.exit(1);
console.log(`PASS: page '${stem}' located, non-empty, with data-services to evaluate.`);
process.exit(0);