#!/usr/bin/env ts-node
/** Tool: run-endpoints-gate — STEP 04. Deterministic gate across the endpoint evaluation:
 *  ÁREA A (contract) requires 0 FAIL + 0 WARN from check-endpoint-contract + check-no-double-write;
 *  ÁREA B (functional/Stage-1 run) runs run-endpoints against the LIVE base and requires 0 FAIL.
 *  Aggregates by area. EXIT 0=both areas PASS, 1=any area FAIL, 2=usage. */
import { execFileSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';

const pageRoot = process.argv[2];
const rootArg = process.argv.find(a => a.startsWith('--root='));
const baseArg = process.argv.find(a => a.startsWith('--base='));
if (!pageRoot || !baseArg) {
  console.error('USAGE: run-endpoints-gate.ts <pageRoot> --base=<apiBase> [--root=<mechanismRoot>]');
  process.exit(2);
}
const root = rootArg ? rootArg.slice('--root='.length) : path.resolve(__dirname, '..', '..');
const base = baseArg.slice('--base='.length);

function runTool(toolRel: string, extraArgs: string[] = []): { fails: number; warns: number } {
  const js = toolRel.replace(/\.ts$/, '.js');
  const compiled = fs.existsSync(path.join(root, 'tools', 'dist', js));
  const bin = compiled ? 'node' : 'ts-node';
  const script = compiled
    ? path.join(root, 'tools', 'dist', js)
    : path.join(root, 'tools', toolRel);
  let out = '';
  try {
    out = String(execFileSync(bin, [script, pageRoot, ...extraArgs], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }));
  } catch (e: any) { out = (e.stdout || '') + (e.stderr || ''); }
  if (out) process.stdout.write(out + '\n');
  return { fails: (out.match(/^FAIL:/gm) || []).length, warns: (out.match(/^WARN:/gm) || []).length };
}

let totalFail = 0;

// ÁREA A — contract (static, no network).
let failsA = 0, warnsA = 0;
for (const t of ['02-audit/check-endpoint-contract.ts', '02-audit/check-no-double-write.ts']) {
  const r = runTool(t);
  failsA += r.fails; warnsA += r.warns;
}
const gateA = failsA === 0 && warnsA === 0 ? 'PASS' : 'FAIL';
console.log(`--- GATE ÁREA A (contract): ${gateA} — FAILs=${failsA}, WARNs=${warnsA} ---`);
if (gateA === 'FAIL') totalFail++;

// ÁREA B — functional Stage-1: probe live base, then read back the gate marker.
const rr = runTool('03-run/run-endpoints.ts', [`--base=${base}`]);
const readback = runTool('03-run/check-stage1-result.ts', []);
const gateBFail = rr.fails > 0 || readback.fails > 0;
console.log(`--- GATE ÁREA B (functional Stage-1): ${gateBFail ? 'FAIL' : 'PASS'} ---`);
if (gateBFail) totalFail++;

console.log(`\n--- RESUMEN: ${totalFail} área(s) FAIL (página ${path.basename(pageRoot)}) ---`);
process.exit(totalFail ? 1 : 0);