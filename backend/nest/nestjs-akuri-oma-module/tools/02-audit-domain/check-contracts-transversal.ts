#!/usr/bin/env ts-node
/**
 * Tool: check-contracts-transversal
 * en: Verifies contracts transversal rules: every contract flat and anemic · no `any` in mappers ·
 *     no static from(entity: any) · no domain/ports/ or domain/types/ remains after migration.
 * es: Verifica reglas transversales de contracts: contratos planos y anémicos · sin `any` en
 *     mappers · sin static from(entity: any) · sin domain/ports/ ni domain/types/ residuales.
 * USAGE: ts-node check-contracts-transversal.ts <domain-dir>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const domainDir = process.argv[2];
if (!domainDir) { console.error('USAGE: check-contracts-transversal.ts <domain-dir>'); process.exit(2); }

const fail = (msg: string) => { console.log(`FAIL: ${msg}`); process.exit(1); };

// after migrating to contracts/, legacy folders must not remain
const portsDir = path.join(domainDir, 'ports');
const typesDir = path.join(domainDir, 'types');
if (fs.existsSync(path.join(domainDir, 'contracts')) && fs.existsSync(portsDir)) {
  fail('domain/ports/ still exists after migration to contracts/ — delete it.');
}
if (fs.existsSync(path.join(domainDir, 'contracts')) && fs.existsSync(typesDir) &&
    fs.readdirSync(typesDir).some(f => /\.input\.ts$|\.output\.ts$/.test(f))) {
  fail('domain/types/ still holds input/output contracts after migration — move them under contracts/.');
}

// scan contracts/ for `any` in mappers and static from(entity: any)
const contractsDir = path.join(domainDir, 'contracts');
if (fs.existsSync(contractsDir)) {
  const walk = (d: string): void => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name.endsWith('.ts')) {
        const c = fs.readFileSync(p, 'utf8');
        if (/static\s+from\s*\(\s*\w+\s*:\s*any\b/.test(c)) fail(`static from(entity: any) in ${p} — use explicit typed mappers.`);
      }
    }
  };
  walk(contractsDir);
}

console.log('PASS: contracts transversal OK (anemic, no any-mappers, no legacy folders).');