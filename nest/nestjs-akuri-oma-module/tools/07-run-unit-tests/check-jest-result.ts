#!/usr/bin/env ts-node
/**
 * Tool: check-jest-result
 * en: STEP 07. Runs Jest with --json and evaluates the test suite result: PASS
 *     only when success is true and numFailedTests == 0. Deterministic.
 *     The report is written to a temp file via --outputFile so that Nest app
 *     startup logs (which pollute stdout) cannot corrupt the JSON parse.
 * es: STEP 07. Ejecuta Jest con --json y evalúa el resultado de la suite: PASS
 *     solo con success true y numFailedTests == 0. El reporte se escribe a un
 *     archivo temporal via --outputFile para que los logs de arranque de Nest
 *     (que ensucian stdout) no corrompan el parseo JSON.
 * USAGE: ts-node check-jest-result.ts --module=<module-root> --cwd=<backend-root>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import { execFileSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';
import { tmpdir } from 'os';

function arg(argv: string[], key: string): string | undefined {
  const prefix = `--${key}=`;
  const a = argv.find(v => v.startsWith(prefix));
  return a ? a.slice(prefix.length) : undefined;
}

const moduleRoot = arg(process.argv.slice(2), 'module');
const cwd = arg(process.argv.slice(2), 'cwd');

if (!moduleRoot || !cwd) {
  console.error('USAGE: check-jest-result.ts --module=<module-root> --cwd=<backend-root>');
  process.exit(2);
}

const reportFile = path.join(tmpdir(), `jest-report-${process.pid}.json`);
try {
  execFileSync('npx', ['jest', moduleRoot, '--json', '--silent', `--outputFile=${reportFile}`], { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
} catch (e: any) {
  const code = typeof e.status === 'number' ? e.status : 1;
  console.log(`FAIL: Jest exited ${code} for module '${moduleRoot}'.`);
  try { fs.rmSync(reportFile); } catch { /* best-effort cleanup */ }
  process.exit(1);
}

let report: any = null;
try { report = JSON.parse(fs.readFileSync(reportFile, 'utf8')); } catch { /* missing/corrupt file */ }
try { fs.rmSync(reportFile); } catch { /* best-effort cleanup */ }

if (!report) {
  console.log(`FAIL: Jest produced no JSON report for module '${moduleRoot}'.`);
  process.exit(1);
}

const failed = report.numFailedTestSuites ?? (report.success ? 0 : 1);
if (!report.success || failed > 0) {
  console.log(`FAIL: unit tests FAIL for module '${moduleRoot}': ${failed} failed suite(s).`);
  process.exit(1);
}
console.log(`PASS: unit tests PASS for module '${moduleRoot}': ${report.numPassedTestSuites} suite(s) green.`);