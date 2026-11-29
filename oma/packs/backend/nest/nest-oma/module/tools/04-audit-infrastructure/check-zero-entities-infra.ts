#!/usr/bin/env ts-node
/**
 * Tool: check-zero-entities-infra
 * en: Verifies no *.entity.ts under infrastructure/ (rule zero-entities). An entity under
 *     infrastructure/ is CRITICAL — entities stay in domain/.
 * es: Verifica que no hay *.entity.ts bajo infrastructure/ (regla zero-entities).
 * USAGE: ts-node check-zero-entities-infra.ts <infra-dir>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-zero-entities-infra.ts <infra-dir>'); process.exit(2); }
if (!fs.existsSync(dir)) { console.log('PASS: no infrastructure/ folder (valid).'); process.exit(0); }

const found: string[] = [];
const walk = (d: string): void => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.entity\.ts$/.test(e.name)) found.push(p);
  }
};
walk(dir);

if (found.length > 0) {
  console.log(`FAIL: entity(ies) under infrastructure/: ${found.map(f => path.basename(f)).join(', ')} — entities stay in domain/ (rule zero-entities).`);
  process.exit(1);
}
console.log('PASS: no entities under infrastructure/ (rule zero-entities).');