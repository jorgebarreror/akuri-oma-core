#!/usr/bin/env ts-node
/**
 * Tool: check-audit-block
 * en: Verifies the entity file header records an audit block: the entity TYPE
 *     (interface-only / simple / master-detail / <new>) and the verified audit points.
 * es: Verifica que la cabecera del archivo de entidad registra el bloque de auditoría:
 *     el TIPO de entidad y los puntos de auditoría verificados.
 * USAGE: ts-node check-audit-block.ts <entity-file>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';

const file = process.argv[2];
if (!file) { console.error('USAGE: check-audit-block.ts <entity-file>'); process.exit(2); }

const c = fs.readFileSync(file, 'utf8');
// @akuri-exempt markers document an approved deviation (e.g. an interface-only type
// contract that needs no audit block). If present and justified, the file is exempt.
const exempt = Array.from(c.matchAll(/@akuri-exempt:?\s*([^\n]*)/g)).map(m => m[1].trim())
  .filter(t => !/No obsolete|PASS|not obsolete/i.test(t));
if (exempt.length > 0) {
  console.log('PASS: @akuri-exempt marker(s) present — file exempt from audit-block rule.');
  process.exit(0);
}
const header = c.slice(0, 3000);

const hasAuditMarker = /Audit/i.test(header);
const hasType = /entity type:|Entity type:|TIPO|type:\s*(interface-only|simple|master-detail|interface|simple entity)/i.test(header);
const hasPASS = /PASS/i.test(header);

const problems: string[] = [];
if (!hasAuditMarker) problems.push('no "Audit" marker in header');
if (!hasType) problems.push('no entity type recorded');
if (!hasPASS) problems.push('no verified audit points (PASS) recorded');

if (problems.length > 0) {
  console.log(`FAIL: audit block incomplete — ${problems.join(', ')}.`);
  process.exit(1);
}
console.log('PASS: audit block present (entity type + verified points).');