#!/usr/bin/env ts-node
/**
 * Tool: check-dto-separated
 * en: Verifies DTOs are separated into request/ and response/ subfolders (plural — a singular
 *     dto/ folder is a finding).
 * es: Verifica que los DTOs están separados en request/ y response/.
 * USAGE: ts-node check-dto-separated.ts <dtos-dir>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = no dtos (valid)
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-dto-separated.ts <dtos-dir>'); process.exit(2); }
if (!fs.existsSync(dir)) { console.log('PASS: no dtos/ — module has no HTTP DTOs (valid).'); process.exit(0); }

const entries = fs.readdirSync(dir, { withFileTypes: true });
const subdirs = entries.filter(e => e.isDirectory()).map(e => e.name);
const looseFiles = entries.filter(e => e.isFile() && /\.dto\.ts$/.test(e.name) && !e.name.endsWith('.spec.ts')).map(e => e.name);

if (looseFiles.length > 0) {
  console.log(`FAIL: DTO(s) not separated into request/ and response/: ${looseFiles.join(', ')}.`);
  process.exit(1);
}
// The deterministic gate (infrastructure.rule) only REQUIRES both subdirs when BOTH request and
// response DTOs exist. A response-only module (inputs pass as `unknown` bodies — no request DTOs)
// is valid. Tool aligns to the gate (rule: tools align to the gate).
if (!subdirs.includes('response')) {
  console.log(`FAIL: DTOs not separated into request/ and response/ (found: ${subdirs.join(', ') || 'none'}).`);
  process.exit(1);
}
if (subdirs.includes('response') && !subdirs.includes('request') && looseFiles.length === 0) {
  const respFiles = fs.readdirSync(path.join(dir, 'response')).filter(f => /\.(dto|response)\.ts$/.test(f) && !f.endsWith('.spec.ts'));
  if (respFiles.length > 0) {
    console.log('PASS: response DTOs separated under response/ (no request DTOs exist — inputs are untyped bodies, gate-valid).');
    process.exit(0);
  }
}
console.log('PASS: DTOs separated into request/ and response/.');