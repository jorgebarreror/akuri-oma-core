#!/usr/bin/env ts-node
/**
 * Tool: check-test-runner
 * en: STEP 08. Verifies the Angular test runner exists in the frontend:
 *     <frontend-root>/node_modules/.bin/ng (Angular CLI).
 * es: STEP 08. Verifica que el runner de tests Angular existe en el frontend.
 * USAGE: ts-node check-test-runner.ts <frontend-root>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';
import * as path from 'path';

const root = process.argv[2];
if (!root) { console.error('USAGE: check-test-runner.ts <frontend-root>'); process.exit(2); }

const ngBin = path.join(root, 'node_modules', '.bin', 'ng');
if (!fs.existsSync(ngBin)) {
  console.log(`FAIL: Angular CLI runner not found: ${ngBin}`);
  process.exit(1);
}
console.log('PASS: Angular CLI runner present.');