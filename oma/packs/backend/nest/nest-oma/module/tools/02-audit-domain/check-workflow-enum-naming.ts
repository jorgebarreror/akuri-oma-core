#!/usr/bin/env ts-node
/**
 * Tool: check-workflow-enum-naming
 * en: Verifies a workflow-status enum follows the *WorkflowStatus naming convention.
 * es: Verifica que un enum de workflow-status sigue la convención de nombre *WorkflowStatus.
 * USAGE: ts-node check-workflow-enum-naming.ts <enum-file>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const file = process.argv[2];
if (!file) { console.error('USAGE: check-workflow-enum-naming.ts <enum-file>'); process.exit(2); }

const c = fs.readFileSync(file, 'utf8');
const enumName = (c.match(/export\s+enum\s+(\w+)/) || [])[1];

if (!enumName) { console.log('FAIL: no exported enum found.'); process.exit(1); }

const isWorkflow = /workflow/i.test(c) || /Workflow/i.test(enumName);
if (isWorkflow && !/WorkflowStatus$/.test(enumName)) {
  console.log(`FAIL: enum '${enumName}' looks like a workflow status but must follow *WorkflowStatus naming.`);
  process.exit(1);
}
console.log(`PASS: enum '${enumName}' naming OK.`);