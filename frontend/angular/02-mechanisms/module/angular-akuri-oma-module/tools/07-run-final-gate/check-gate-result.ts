#!/usr/bin/env ts-node
/**
 * Tool: check-gate-result
 * en: STEP 07. Verifies the deterministic gate ran with PASS: exit 0. A gate
 *     exit of 1 (or 2 = special valid state with findings) is a FAIL.
 * es: STEP 07. Verifica que el gate determinista terminó en PASS (exit 0).
 * USAGE: ts-node check-gate-result.ts --module=<name> --gate=<gate-dir>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';
import * as path from 'path';
import { execFileSync } from 'child_process';

function arg(argv: string[], key: string): string | undefined {
  const prefix = `--${key}=`;
  const a = argv.find(v => v.startsWith(prefix));
  return a ? a.slice(prefix.length) : undefined;
}

const moduleName = arg(process.argv.slice(2), 'module');
const gateDir = arg(process.argv.slice(2), 'gate');
if (!moduleName || !gateDir) {
  console.error('USAGE: check-gate-result.ts --module=<name> --gate=<gate-dir>');
  process.exit(2);
}

const gate = path.join(gateDir, 'audit-angular.ts');
if (!fs.existsSync(gate)) {
  console.log(`FAIL: gate not found: ${gate}`);
  process.exit(1);
}

try {
  execFileSync('npx', ['ts-node', gate, `--module=${moduleName}`], { encoding: 'utf8', stdio: ['ignore', 'inherit', 'inherit'] });
} catch (e: any) {
  const code = typeof e.status === 'number' ? e.status : 1;
  console.log(`FAIL: gate exited ${code} for module '${moduleName}'.`);
  process.exit(1);
}
console.log(`PASS: gate passed for module '${moduleName}'.`);