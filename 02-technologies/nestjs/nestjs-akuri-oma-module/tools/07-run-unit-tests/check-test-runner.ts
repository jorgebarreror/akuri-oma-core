#!/usr/bin/env ts-node
/**
 * Tool: check-test-runner
 * en: ENTRY GATE for STEP 07. Verifies the Jest test runner is available at the
 *     backend root (node_modules/.bin/jest or a jest config). Deterministic.
 * es: ENTRY GATE del STEP 07. Verifica que Jest está disponible en la raíz del
 *     backend.
 * USAGE: ts-node check-test-runner.ts <backend-root>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';
import * as path from 'path';

const root = process.argv[2];
if (!root) { console.error('USAGE: check-test-runner.ts <backend-root>'); process.exit(2); }
if (!fs.existsSync(root)) { console.log(`FAIL: backend root does not exist: ${root}`); process.exit(1); }

const jestBin = path.join(root, 'node_modules/.bin/jest');
const pkg = path.join(root, 'package.json');
const hasJestBin = fs.existsSync(jestBin);
const hasJestDep = fs.existsSync(pkg) && (() => {
  try { const p = JSON.parse(fs.readFileSync(pkg, 'utf8')); return !!(p.devDependencies?.jest || p.dependencies?.jest); }
  catch { return false; }
})();

if (!hasJestBin && !hasJestDep) {
  console.log(`FAIL: Jest runner not found at backend root: ${root}`);
  process.exit(1);
}
console.log(`PASS: Jest runner available at backend root: ${root}`);