#!/usr/bin/env ts-node
/**
 * Tool: run-ng-test
 * en: STEP 08. Runs the module's unit-test suite with the Angular CLI (ng test)
 *     from the frontend root and propagates the runner exit code. --silent
 *     suppresses per-test logs. --project targets a named Angular project.
 * es: STEP 08. Ejecuta la suite de tests del módulo con el CLI Angular.
 * USAGE: ts-node run-ng-test.ts --module=<module-root> --cwd=<frontend-root>
 *        [--project=<angular-project>] [--silent]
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
const project = arg(process.argv.slice(2), 'project');
const silent = process.argv.slice(2).includes('--silent');

if (!moduleRoot || !cwd) {
  console.error('USAGE: run-ng-test.ts --module=<module-root> --cwd=<frontend-root> [--project=] [--silent]');
  process.exit(2);
}

const ngArgs = ['ng', 'test'];
if (project) ngArgs.push('--project=' + project);
ngArgs.push('--watch=false', '--browsers=ChromeHeadless');
if (silent) ngArgs.push('--silent');

try {
  execFileSync('npx', ngArgs, { cwd, encoding: 'utf8', stdio: ['ignore', 'inherit', 'inherit'] });
} catch (e: any) {
  const code = typeof e.status === 'number' ? e.status : 1;
  console.log(`FAIL: ng test exited ${code} for module '${moduleRoot}'.`);
  process.exit(1);
}
console.log(`PASS: unit-test suite passed for module '${moduleRoot}'.`);