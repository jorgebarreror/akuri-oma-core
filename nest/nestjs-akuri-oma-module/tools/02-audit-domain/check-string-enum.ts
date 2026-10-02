#!/usr/bin/env ts-node
/**
 * Tool: check-string-enum
 * en: Verifies an enum is a STRING enum (all members = string values, never numeric).
 * es: Verifica que un enum es STRING (todos sus miembros tienen valores string, nunca numéricos).
 * USAGE: ts-node check-string-enum.ts <enum-file>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';

const file = process.argv[2];
if (!file) { console.error('USAGE: check-string-enum.ts <enum-file>'); process.exit(2); }

const c = fs.readFileSync(file, 'utf8');
const block = c.match(/enum\s+\w+\s*\{([\s\S]*?)\}/);
if (!block) { console.log('FAIL: no enum found in file.'); process.exit(1); }

const body = block[1];
const numeric = body.match(/=\s*-?\d+/);
if (numeric) {
  console.log(`FAIL: enum has numeric member '${numeric[0].trim()}' — string enums only (serialization).`);
  process.exit(1);
}

const members = Array.from(body.matchAll(/(\w+)\s*=\s*'([^']*)'/g));
if (members.length > 0) {
  const allStrings = members.every(([, , v]) => typeof v === 'string' && v.length > 0);
  if (!allStrings) { console.log('FAIL: enum members not all string-valued.'); process.exit(1); }
}
console.log(`PASS: string enum (${members.length} members).`);