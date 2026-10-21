#!/usr/bin/env ts-node
/**
 * Tool: check-outputs-separated
 * en: Verifies read-models live in contracts/outputs/<module>.<area>.output.ts — NOT embedded in
 *     ports. Any `interface *Output` declared inside a port file is a violation.
 * es: Verifica que los read-models viven en contracts/outputs/<module>.<area>.output.ts — NO
 *     embebidos en ports. Cualquier `interface *Output` declarada dentro de un port es violación.
 * USAGE: ts-node check-outputs-separated.ts <contracts-dir>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const contractsDir = process.argv[2];
if (!contractsDir) { console.error('USAGE: check-outputs-separated.ts <contracts-dir>'); process.exit(2); }

const outputsDir = path.join(contractsDir, 'outputs');
if (!fs.existsSync(outputsDir)) {
  console.log('FAIL: missing contracts/outputs/ — read-models must live here, not in ports.');
  process.exit(1);
}
const outputFiles = fs.readdirSync(outputsDir).filter(f => /\.output\.ts$/.test(f));
if (outputFiles.length === 0) {
  console.log('FAIL: contracts/outputs/ has no *.output.ts read-models.');
  process.exit(1);
}

// ports must NOT embed Output interfaces
const portsDir = path.join(contractsDir, 'ports-repository');
if (fs.existsSync(portsDir)) {
  for (const pf of fs.readdirSync(portsDir).filter(f => f.endsWith('.ts'))) {
    const pc = fs.readFileSync(path.join(portsDir, pf), 'utf8');
    const embedded = Array.from(pc.matchAll(/^\s*(?:export\s+)?interface\s+(\w*Output)\b/gm)).map(m => m[1]);
    if (embedded.length > 0) {
      console.log(`FAIL: read-model '${embedded[0]}' embedded in port file ${pf} — move to contracts/outputs/.`);
      process.exit(1);
    }
  }
}

console.log(`PASS: ${outputFiles.length} output read-model(s) in outputs/, none embedded in ports.`);