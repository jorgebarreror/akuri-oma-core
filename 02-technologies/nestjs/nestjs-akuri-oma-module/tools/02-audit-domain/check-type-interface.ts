#!/usr/bin/env ts-node
/**
 * Tool: check-type-interface
 * en: Verifies a domain type file declares INTERFACES, never classes (entities own the classes).
 * es: Verifica que un archivo de tipos de dominio declara INTERFACES, nunca clases.
 * USAGE: ts-node check-type-interface.ts <type-file>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';

const file = process.argv[2];
if (!file) { console.error('USAGE: check-type-interface.ts <type-file>'); process.exit(2); }

const c = fs.readFileSync(file, 'utf8');
const classes = Array.from(c.matchAll(/^\s*(?:export\s+)?(?:abstract\s+)?class\s+\w+/gm));
if (classes.length > 0) {
  console.log(`FAIL: type file declares class(es) — contracts are interfaces (${classes[0][0].trim()}).`);
  process.exit(1);
}
const interfaces = (c.match(/interface\s+\w+/g) || []).length;
console.log(`PASS: type file is interface-only (${interfaces} interface(s)).`);