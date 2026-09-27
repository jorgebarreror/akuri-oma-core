#!/usr/bin/env ts-node
/**
 * Tool: check-static-reconstruct
 * en: Verifies a persisted domain entity exposes a static reconstruction factory
 *     `static reconstruct(params): Entity`.
 * es: Verifica que una entidad de dominio persistida expone la fábrica estática de
 *     reconstrucción `static reconstruct(params): Entity`.
 * USAGE: ts-node check-static-reconstruct.ts <entity-file>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';

const file = process.argv[2];
if (!file) { console.error('USAGE: check-static-reconstruct.ts <entity-file>'); process.exit(2); }

const c = fs.readFileSync(file, 'utf8');
// @akuri-exempt markers document an approved deviation (e.g. an interface-only type
// contract with no class to reconstruct). If present and justified, the file is exempt.
const exempt = Array.from(c.matchAll(/@akuri-exempt:?\s*([^\n]*)/g)).map(m => m[1].trim())
  .filter(t => !/No obsolete|PASS|not obsolete/i.test(t));
if (exempt.length > 0) {
  console.log('PASS: @akuri-exempt marker(s) present — file exempt from static-reconstruct rule.');
  process.exit(0);
}
if (!/\bstatic\s+reconstruct\s*\(/.test(c)) {
  console.log('FAIL: entity lacks the static reconstruction factory (static reconstruct(...)).');
  process.exit(1);
}
console.log('PASS: static reconstruct(...) present.');