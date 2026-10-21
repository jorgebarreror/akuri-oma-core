#!/usr/bin/env ts-node
/** Tool: check-locate-page — STEP 01 (ux/ui). Verifies the page orchestrator exists, the page
 *  is non-empty, and the page's UX/UI SPEC exists (docs/testing/ui-ux/spec.md → the scenarios
 *  that Stage-2 evaluates). No spec → nothing to evaluate at UX/UI level → ABORT.
 *  EXIT 0=PASS, 1=FAIL, 2=usage. */
import * as fs from 'fs';
import * as path from 'path';
import { uxuiSpec } from '../lib/common';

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
  console.log(`FAIL: ${pageRoot} is empty. Nothing to evaluate.`);
  failed = true;
}

const spec = uxuiSpec(pageRoot);
if (!fs.existsSync(spec)) {
  console.log(`FAIL: UX/UI spec not found: ${spec} — nothing to evaluate at UX/UI level. ABORT.`);
  failed = true;
} else {
  console.log(`PASS: UX/UI spec present (${spec}).`);
}

if (failed) process.exit(1);
console.log(`PASS: page '${stem}' located with a UX/UI spec to evaluate.`);
process.exit(0);