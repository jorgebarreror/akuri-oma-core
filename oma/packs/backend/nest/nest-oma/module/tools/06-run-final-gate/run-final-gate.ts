#!/usr/bin/env ts-node
/**
 * Tool: run-final-gate
 * en: STEP 06. Executes the deterministic gate audit-oma.ts for one module and
 *     propagates its exit code. The gate runs INSIDE the backend context
 *     (cwd) so its TypeScript dependencies resolve. Optional --json writes the
 *     gate report to --out=<file>.
 * es: STEP 06. Ejecuta el gate determinista audit-oma.ts para un módulo y
 *     propaga su código de salida. Corre dentro del contexto del backend.
 * USAGE: ts-node run-final-gate.ts --module=<name> --gate=<gate-dir>
 *        [--cwd=<backend-root>] [--json --out=<file>]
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
const outFile = arg(process.argv.slice(2), 'out');
const json = process.argv.slice(2).includes('--json');

if (!moduleName || !gateDir) {
  console.error('USAGE: run-final-gate.ts --module=<name> --gate=<gate-dir> [--cwd=] [--json --out=]');
  process.exit(3);
}

const gate = path.join(gateDir, 'audit-oma.ts');
if (!fs.existsSync(gate)) {
  console.log(`FAIL: gate not found: ${gate}`);
  process.exit(1);
}

const runCwd = cwd || path.dirname(path.dirname(gateDir));
const gateArgs = [`ts-node`, gate, `--module=${moduleName}`];
if (json) gateArgs.push('--json');

let stdout = '';
try {
  stdout = execFileSync('npx', gateArgs, { cwd: runCwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] });
} catch (e: any) {
  if (outFile) { try { fs.writeFileSync(outFile, stdout); } catch {} }
  const code = typeof e.status === 'number' ? e.status : 1;
  console.log(`FAIL: gate exited ${code} for module '${moduleName}'.`);
  process.exit(code === 2 ? 2 : 1);
}

if (outFile) { fs.writeFileSync(outFile, stdout); }
console.log(`PASS: gate passed for module '${moduleName}'.`);