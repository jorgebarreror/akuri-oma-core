#!/usr/bin/env ts-node
/**
 * Tool: make-dir
 * en: Support. Creates a directory (and parents) if missing, then confirms it
 *     exists. Deterministic.
 * es: Soporte. Crea un directorio (y sus padres) si falta, y confirma que existe.
 * USAGE: ts-node make-dir.ts <path>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';

const p = process.argv[2];
if (!p) { console.error('USAGE: make-dir.ts <path>'); process.exit(2); }

fs.mkdirSync(p, { recursive: true });
if (!fs.existsSync(p) || !fs.statSync(p).isDirectory()) {
  console.log(`FAIL: could not create directory: ${p}`);
  process.exit(1);
}
console.log(`PASS: directory ready: ${p}`);