#!/usr/bin/env ts-node
/**
 * Tool: check-operation-folders
 * en: Verifies operation/ groups non-CRUD cases one folder per case/subdomain
 *     (operation/checkout/, operation/direct/) — no loose use cases in the operation/ root.
 * es: Verifica que operation/ agrupa casos no-CRUD, una carpeta por caso/subdominio.
 * USAGE: ts-node check-operation-folders.ts <operation-folder>
 * EXIT:  0 = PASS, 1 = FAIL (or 2 when operation/ does not exist = optional PASS)
 */
import * as fs from 'fs';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-operation-folders.ts <operation-folder>'); process.exit(2); }

if (!fs.existsSync(dir)) {
  console.log('PASS: no operation/ folder — no non-CRUD cases (valid).');
  process.exit(0);
}

const loose = fs.readdirSync(dir).filter(f => /\.use-case\.ts$/.test(f) && !f.endsWith('.spec.ts'));
if (loose.length > 0) {
  console.log(`FAIL: loose use case(s) in the operation/ root: ${loose.join(', ')} — group them one folder per case.`);
  process.exit(1);
}
console.log('PASS: operation/ groups cases one folder per case/subdomain.');