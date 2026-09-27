#!/usr/bin/env ts-node
/**
 * Tool: check-inputs-file
 * en: Verifies contracts/inputs/<module>.input.ts exists and defines flat/anemic input interfaces.
 * es: Verifica que contracts/inputs/<module>.input.ts existe y define inputs planos/anémicos.
 * USAGE: ts-node check-inputs-file.ts <contracts-dir> <module-name>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const contractsDir = process.argv[2];
const moduleName = process.argv[3];
if (!contractsDir || !moduleName) { console.error('USAGE: check-inputs-file.ts <contracts-dir> <module-name>'); process.exit(2); }

const inputFile = path.join(contractsDir, 'inputs', `${moduleName}.input.ts`);
if (!fs.existsSync(inputFile)) {
  console.log(`FAIL: missing contracts/inputs/${moduleName}.input.ts.`);
  process.exit(1);
}
const c = fs.readFileSync(inputFile, 'utf8');
if (/private\s+\w|get\s+\w+\(\)|\bclone\s*\(|\bcreate\s*\(/.test(c)) {
  console.log('FAIL: inputs file is not flat/anemic (rule domain-pure).');
  process.exit(1);
}
console.log(`PASS: contracts/inputs/${moduleName}.input.ts present and anemic.`);