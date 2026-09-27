#!/usr/bin/env ts-node
/**
 * Tool: check-contracts-structure
 * en: Verifies the canonical contracts layout: domain/contracts/{inputs,outputs,ports-repository,
 *     ports-gateway} — one subfolder per CONTRACT KIND, not per entity. Legacy domain/ports/
 *     accepted only during migration.
 * es: Verifica el layout canónico de contracts: domain/contracts/{inputs,outputs,ports-repository,
 *     ports-gateway} — una subcarpeta por TIPO de contrato, no por entidad.
 * USAGE: ts-node check-contracts-structure.ts <domain-dir>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const domainDir = process.argv[2];
if (!domainDir) { console.error('USAGE: check-contracts-structure.ts <domain-dir>'); process.exit(2); }

const contractsDir = path.join(domainDir, 'contracts');
if (fs.existsSync(contractsDir)) {
  // required: inputs, outputs, ports-repository · optional: ports-gateway (only when the
  // module talks to external systems — a module without gateways must NOT declare one)
  const required = ['inputs', 'outputs', 'ports-repository'];
  const existing = fs.readdirSync(contractsDir).filter(e => fs.statSync(path.join(contractsDir, e)).isDirectory());
  const missing = required.filter(r => !existing.includes(r));
  if (missing.length > 0) {
    console.log(`FAIL: contracts/ missing canonical subfolder(s): ${missing.join(', ')}.`);
    process.exit(1);
  }
  console.log('PASS: contracts/ has the canonical layout (inputs, outputs, ports-repository).');
  process.exit(0);
}

if (fs.existsSync(path.join(domainDir, 'ports'))) {
  console.log('LEGACY: domain/ports/ present — accepted only during migration.');
  process.exit(0);
}

console.log('FAIL: no domain/contracts/ nor domain/ports/ found.');
process.exit(1);