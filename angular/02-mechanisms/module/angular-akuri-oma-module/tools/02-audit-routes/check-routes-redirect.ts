#!/usr/bin/env ts-node
/**
 * Tool: check-routes-redirect
 * en: STEP 02. Verifies the module routes start with a canonical root redirect:
 *     `{ path: '', redirectTo: '<first>', pathMatch: 'full' }`. Deterministic.
 * es: STEP 02. Verifica que las rutas del módulo inician con redirect raíz.
 * USAGE: ts-node check-routes-redirect.ts <routes-file>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';

const file = process.argv[2];
if (!file) { console.error('USAGE: check-routes-redirect.ts <routes-file>'); process.exit(2); }

const content = fs.readFileSync(file, 'utf8');
const re = /path:\s*''\s*,\s*redirectTo\s*:\s*'[^']+'\s*,\s*pathMatch\s*:\s*'full'/;
if (!re.test(content)) {
  console.log("FAIL: routes must start with { path: '', redirectTo: '<page>', pathMatch: 'full' }.");
  process.exit(1);
}
console.log('PASS: canonical root redirect present.');