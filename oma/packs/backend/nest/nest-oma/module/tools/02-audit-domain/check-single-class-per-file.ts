#!/usr/bin/env ts-node
/**
 * Tool: check-single-class-per-file
 * en: Verifies an entity file declares EXACTLY ONE exported class.
 * es: Verifica que un archivo de entidad declara EXACTAMENTE UNA clase exportada.
 * USAGE: ts-node check-single-class-per-file.ts <entity-file>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';

const file = process.argv[2];
if (!file) { console.error('USAGE: check-single-class-per-file.ts <entity-file>'); process.exit(2); }

const content = fs.readFileSync(file, 'utf8');
// @akuri-exempt markers document an approved deviation (e.g. an interface-only type
// contract — no class by design). If present and justified, the file is exempt.
const exempt = Array.from(content.matchAll(/@akuri-exempt:?\s*([^\n]*)/g)).map(m => m[1].trim())
  .filter(t => !/No obsolete|PASS|not obsolete/i.test(t));
if (exempt.length > 0) {
  console.log('PASS: @akuri-exempt marker(s) present — file exempt from single-class rule.');
  process.exit(0);
}
const classes = Array.from(content.matchAll(/export\s+(?:abstract\s+)?class\s+(\w+)/g)).map(m => m[1]);
const nonExported = Array.from(content.matchAll(/^\s*(?:abstract\s+)?class\s+(\w+)/gm)).map(m => m[1]);

const allClasses = classes.length + nonExported.length;
if (allClasses > 1) {
  console.log(`FAIL: File declares ${allClasses} classes. One entity per file.`);
  process.exit(1);
}
if (allClasses === 0) {
  console.log('FAIL: No class found in entity file.');
  process.exit(1);
}
console.log(`PASS: single class (${classes[0] || nonExported[0]}) per file.`);