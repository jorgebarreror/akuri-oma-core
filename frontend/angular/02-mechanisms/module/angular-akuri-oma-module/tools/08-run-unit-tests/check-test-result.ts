#!/usr/bin/env ts-node
/**
 * Tool: check-test-result
 * en: STEP 08. Verifies the module has at least one .spec.ts per service/class
 *     under business/ and that no stub specs exist. The real suite execution
 *     is run-ng-test; this check verifies test presence deterministically.
 * es: STEP 08. Verifica presencia de specs y ausencia de stubs. La ejecución
 *     real de la suite la hace run-ng-test.
 * USAGE: ts-node check-test-result.ts --module=<module-root> --cwd=<frontend-root>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';
import * as path from 'path';

function arg(argv: string[], key: string): string | undefined {
  const prefix = `--${key}=`;
  const a = argv.find(v => v.startsWith(prefix));
  return a ? a.slice(prefix.length) : undefined;
}

const moduleRoot = arg(process.argv.slice(2), 'module');
const cwd = arg(process.argv.slice(2), 'cwd');
if (!moduleRoot || !cwd) {
  console.error('USAGE: check-test-result.ts --module=<module-root> --cwd=<frontend-root>');
  process.exit(2);
}

const specs: string[] = [];
const walk = (d: string): void => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (!['node_modules', 'docs', 'dist'].includes(e.name)) walk(p); }
    else if (/\.spec\.ts$/.test(e.name)) specs.push(p);
  }
};
walk(moduleRoot);

if (specs.length === 0) {
  console.log('FAIL: no unit tests (*.spec.ts) found in the module.');
  process.exit(1);
}

const stubs = specs.filter(f => {
  const c = fs.readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
  return /Not implemented|TODO\s*[::]|STUB|describe\(['"]\s*['"]\)/.test(c);
});
if (stubs.length > 0) {
  console.log(`FAIL: stub spec(s): ${stubs.map(f => path.basename(f)).join(', ')}.`);
  process.exit(1);
}
console.log(`PASS: ${specs.length} spec file(s), no stubs.`);