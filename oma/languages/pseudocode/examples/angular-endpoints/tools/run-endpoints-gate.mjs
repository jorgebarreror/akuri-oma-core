#!/usr/bin/env node
/**
 * STEP 04 — final gate. Aggregates the two independent areas:
 *   AREA A = contract (check-endpoint-contract + check-no-double-write): 0 FAIL, 0 WARN
 *   AREA B = functional (run-endpoints): 0 FAIL
 * Writes <root>/docs/reports/gate-stage1.json and prints one gate line.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { arg } from './lib/report.mjs';

const root = arg('root');
const base = arg('base');
if (!root) {
  process.stderr.write('usage: run-endpoints-gate --root=<pageRoot> --base=<apiBase>\n');
  process.exit(2);
}

const here = path.dirname(fileURLToPath(import.meta.url));

function runTool(tool, extra = []) {
  try {
    return execFileSync('node', [path.join(here, tool), `--root=${root}`, ...extra], { encoding: 'utf8' });
  } catch (error) {
    return `${error.stdout ?? ''}${error.stderr ?? ''}`;
  }
}

const count = (out, kind) => (out.match(new RegExp(`^${kind}:`, 'gm')) || []).length;

let areaAOut = '';
let areaAFails = 0;
let areaAWarns = 0;
for (const tool of ['check-endpoint-contract.mjs', 'check-no-double-write.mjs']) {
  const out = runTool(tool);
  process.stdout.write(out);
  areaAOut += out;
  areaAFails += count(out, 'FAIL');
  areaAWarns += count(out, 'WARN');
}
const areaA = areaAFails === 0 && areaAWarns === 0 ? 'PASS' : 'FAIL';

const areaBOut = runTool('run-endpoints.mjs', [`--base=${base ?? ''}`]);
process.stdout.write(areaBOut);
const areaB = count(areaBOut, 'FAIL') === 0 ? 'PASS' : 'FAIL';

process.stdout.write(`INFO: [run-endpoints-gate/gate] (${root}) AREA_A(contract)=${areaA} AREA_B(functional)=${areaB}\n`);

const verdict = areaA === 'PASS' && areaB === 'PASS' ? 'PASS' : 'FAIL';
const gate = {
  schemaVersion: 1,
  verifier: 'run-endpoints-gate',
  subject: root,
  areas: { contract: areaA, functional: areaB },
  verdict,
};
const reportsDir = path.join(root, 'docs', 'reports');
mkdirSync(reportsDir, { recursive: true });
writeFileSync(path.join(reportsDir, 'gate-stage1.json'), `${JSON.stringify(gate, null, 2)}\n`);

if (verdict === 'PASS') {
  process.stdout.write(`PASS: [run-endpoints-gate/gate] (${root}) both areas compliant\n`);
} else {
  process.stdout.write(`FAIL: [run-endpoints-gate/gate] (${root}) both areas must pass (contract=${areaA}, functional=${areaB})\n`);
}

process.exit(0);
