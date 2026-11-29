#!/usr/bin/env ts-node
/**
 * Tool: identify-entity-type
 * en: Identifies the entity type from its shape and reports it. Types:
 *     - interface-only: declares interfaces, no persistence class
 *     - simple: single class, no master/detail associations
 *     - master-detail: a class with child collections / find-by-<master> references
 *     - <new>: an unrecognized shape — must be documented in the file itself
 * es: Identifica el tipo de entidad según su forma y lo reporta.
 * USAGE: ts-node identify-entity-type.ts <entity-file>
 * EXIT:  0 = known type (PASS), 1 = new/unknown type
 */
import * as fs from 'fs';

const file = process.argv[2];
if (!file) { console.error('USAGE: identify-entity-type.ts <entity-file>'); process.exit(2); }

const c = fs.readFileSync(file, 'utf8');

let type: string;
if (!/^\s*(export\s+)?class\s+/m.test(c) && /interface\s+\w+/.test(c)) {
  type = 'interface-only';
} else if (/interface\s+\w+/.test(c) && /(children|items|details|lines)\s*[:=]/.test(c)) {
  type = 'master-detail';
} else if (/class\s+\w+/.test(c)) {
  type = 'simple';
} else {
  console.log('NEW TYPE: unrecognized entity shape — document it in the entity file with handling instructions.');
  process.exit(1);
}

console.log(`PASS: entity type = ${type}.`);
if (!/entity type:/i.test(c.slice(0, 3000))) {
  console.log(`NOTE: entity type '${type}' not yet recorded in the header audit block.`);
}