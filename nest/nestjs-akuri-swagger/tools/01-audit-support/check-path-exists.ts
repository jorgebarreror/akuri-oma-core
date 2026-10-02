#!/usr/bin/env ts-node
/**
 * Tool: check-path-exists
 * en: ENTRY GATE support. Verifies a path exists. Deterministic: no path, no
 *     advance.
 * es: Soporte de ENTRY GATE. Verifica que una ruta existe. Determinista.
 * USAGE: ts-node check-path-exists.ts <path>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';

const p = process.argv[2];
if (!p) { console.error('USAGE: check-path-exists.ts <path>'); process.exit(2); }

if (!fs.existsSync(p)) {
  console.log(`FAIL: path does not exist: ${p}`);
  process.exit(1);
}
console.log(`PASS: path exists: ${p}`);