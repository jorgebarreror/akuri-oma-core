#!/usr/bin/env ts-node
/**
 * Tool: make-dir
 * en: ENTRY GATE support. Creates a directory (recursive). Deterministic,
 *     idempotent. Used by the REPORT STEP to materialize snapshot folders.
 * es: Soporte. Crea un directorio (recursivo). Determinista e idempotente.
 * USAGE: ts-node make-dir.ts <dir>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: make-dir.ts <dir>'); process.exit(2); }

try {
  fs.mkdirSync(dir, { recursive: true });
  console.log(`PASS: directory ready: ${dir}`);
} catch (e: any) {
  console.log(`FAIL: cannot create directory ${dir}: ${e.message}`);
  process.exit(1);
}