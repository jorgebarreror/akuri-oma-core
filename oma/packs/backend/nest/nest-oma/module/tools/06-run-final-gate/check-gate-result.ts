#!/usr/bin/env ts-node
/**
 * Tool: check-gate-result
 * en: STEP 06. Re-runs the gate audit-oma.ts with --json and evaluates the
 *     report summary: PASS only when critical == 0 AND warning == 0. Reads the
 *     summary counters from the JSON report. Deterministic.
 * es: STEP 06. Re-ejecuta el gate con --json y evalúa el resumen: PASS solo con
 *     critical == 0 y warning == 0.
 * USAGE: ts-node check-gate-result.ts --module=<name> --gate=<gate-dir>
 *        [--cwd=<backend-root>]
 * EXIT:  0 = PASS, 1 = FAIL, 2 = special valid state (gate), 3 = usage error
 */
import { execFileSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';

function arg(argv: string[], key: string): string | undefined {
  const prefix = `--${key}=`;
  const a = argv.find(v => v.startsWith(prefix));
  return a ? a.slice(prefix.length) : undefined;
}

const moduleName = arg(process.argv.slice(2), 'module');
const gateDir = arg(process.argv.slice(2), 'gate');
const cwd = arg(process.argv.slice(2), 'cwd');

if (!moduleName || !gateDir) {
  console.error('USAGE: check-gate-result.ts --module=<name> --gate=<gate-dir> [--cwd=]');
  process.exit(3);
}

const gate = path.join(gateDir, 'audit-oma.ts');
if (!fs.existsSync(gate)) {
  console.log(`FAIL: gate not found: ${gate}`);
  process.exit(1);
}

const runCwd = cwd || path.dirname(path.dirname(gateDir));
let stdout = '';
try {
  stdout = execFileSync('npx', ['ts-node', gate, `--module=${moduleName}`, '--json'], { cwd: runCwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] });
} catch (e: any) {
  const code = typeof e.status === 'number' ? e.status : 1;
  console.log(`FAIL: gate exited ${code} for module '${moduleName}'.`);
  process.exit(code === 2 ? 2 : 1);
}

let summary: any = null;
try {
  const report = JSON.parse(stdout);
  summary = report.summary || report;
} catch { /* non-JSON output: fall through */ }

if (!summary) {
  console.log(`FAIL: gate produced no JSON summary for module '${moduleName}'.`);
  process.exit(1);
}

const critical = summary.critical ?? 0;
const warning = summary.warning ?? 0;
if (critical > 0 || warning > 0) {
  console.log(`FAIL: gate result for '${moduleName}': ${critical} critical, ${warning} warning.`);
  process.exit(1);
}
console.log(`PASS: gate result for '${moduleName}': 0 critical, 0 warning.`);