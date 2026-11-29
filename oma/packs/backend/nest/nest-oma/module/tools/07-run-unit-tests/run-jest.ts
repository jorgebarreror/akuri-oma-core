#!/usr/bin/env ts-node
/**
 * Tool: run-jest
 * en: STEP 07. Runs the module's unit-test suite with Jest from the backend
 *     root and propagates the runner exit code. --silent suppresses per-test
 *     logs (jest --silent).
 * es: STEP 07. Ejecuta la suite de tests del módulo con Jest desde la raíz del
 *     backend y propaga el código de salida. --silent suprime logs por test.
 * USAGE: ts-node run-jest.ts --module=<module-root> --cwd=<backend-root>
 *        [--silent]
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import { execFileSync } from 'child_process';

function arg(argv: string[], key: string): string | undefined {
  const prefix = `--${key}=`;
  const a = argv.find(v => v.startsWith(prefix));
  return a ? a.slice(prefix.length) : undefined;
}

const moduleRoot = arg(process.argv.slice(2), 'module');
const cwd = arg(process.argv.slice(2), 'cwd');
const silent = process.argv.slice(2).includes('--silent');

if (!moduleRoot || !cwd) {
  console.error('USAGE: run-jest.ts --module=<module-root> --cwd=<backend-root> [--silent]');
  process.exit(2);
}

const jestArgs = [moduleRoot];
if (silent) jestArgs.push('--silent');

try {
  execFileSync('npx', ['jest', ...jestArgs], { cwd, encoding: 'utf8', stdio: ['ignore', 'inherit', 'inherit'] });
} catch (e: any) {
  const code = typeof e.status === 'number' ? e.status : 1;
  console.log(`FAIL: Jest exited ${code} for module '${moduleRoot}'.`);
  process.exit(1);
}
console.log(`PASS: Jest suite passed for module '${moduleRoot}'.`);