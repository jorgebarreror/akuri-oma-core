#!/usr/bin/env ts-node
/**
 * Tool: check-not-empty
 * en: ENTRY GATE support. Verifies a path is not empty (a folder with at least
 *     one entry, or a non-empty file). Deterministic.
 * es: Soporte de ENTRY GATE. Verifica que una ruta no está vacía.
 * USAGE: ts-node check-not-empty.ts <path>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';

const p = process.argv[2];
if (!p) { console.error('USAGE: check-not-empty.ts <path>'); process.exit(2); }
if (!fs.existsSync(p)) {
  console.log(`FAIL: path does not exist: ${p}`);
  process.exit(1);
}

const st = fs.statSync(p);
let empty = true;
if (st.isDirectory()) {
  empty = fs.readdirSync(p).length === 0;
} else {
  empty = fs.readFileSync(p, 'utf8').trim() === '';
}

if (empty) {
  console.log(`FAIL: path is empty: ${p}`);
  process.exit(1);
}
console.log(`PASS: path is not empty: ${p}`);