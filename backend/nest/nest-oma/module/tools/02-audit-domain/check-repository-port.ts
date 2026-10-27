#!/usr/bin/env ts-node
/**
 * Tool: check-repository-port
 * en: Verifies at least one outbound persistence port exists under contracts/ports-repository/.
 * es: Verifica que existe al menos un puerto de persistencia de salida bajo contracts/ports-repository/.
 * USAGE: ts-node check-repository-port.ts <contracts-dir>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const contractsDir = process.argv[2];
if (!contractsDir) { console.error('USAGE: check-repository-port.ts <contracts-dir>'); process.exit(2); }

const repoDir = path.join(contractsDir, 'ports-repository');
if (!fs.existsSync(repoDir)) {
  console.log('FAIL: missing contracts/ports-repository/ — the module must declare a persistence contract.');
  process.exit(1);
}
const ports = fs.readdirSync(repoDir).filter(f => /\.port\.ts$/.test(f));
if (ports.length === 0) {
  console.log('FAIL: contracts/ports-repository/ has no *.port.ts — a persistence contract is required.');
  process.exit(1);
}
console.log(`PASS: ${ports.length} outbound persistence port(s) declared.`);