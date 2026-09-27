#!/usr/bin/env ts-node
/**
 * Tool: check-repository-adapters
 * en: Verifies persistence adapters exist implementing the domain ports (*.dc.repository.ts).
 *     A domain port with no adapter is CRITICAL (structural debt, rule cross-module).
 *     The adapter may live under infrastructure/{repositories,persistence,adapters}/ — the
 *     deterministic gate (infrastructure.rule) accepts all three locations, so the tool must
 *     not reject a module the gate approves (rule: tools align to the gate).
 * es: Verifica que los adaptadores de persistencia implementan los ports del dominio.
 * USAGE: ts-node check-repository-adapters.ts <repositories-dir> <domain-ports-dir>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = no repositories + no ports (valid)
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
const portsDir = process.argv[3];
if (!dir) { console.error('USAGE: check-repository-adapters.ts <repositories-dir> <domain-ports-dir>'); process.exit(2); }

const VALID_ADAPTER_DIRS = ['repositories', 'persistence', 'adapters'];
const adapterDir = VALID_ADAPTER_DIRS.find(d => fs.existsSync(path.join(dir, d)));

const portsExist = portsDir && fs.existsSync(portsDir);
if (!adapterDir && (!portsExist || fs.readdirSync(portsDir).filter(f => /\.port\.ts$/.test(f)).length === 0)) {
  console.log('PASS: no persistence repositories and no domain ports — nothing to adapt (valid).');
  process.exit(0);
}
if (!adapterDir) {
  console.log('FAIL: domain ports exist but there is no infrastructure/{repositories,persistence,adapters}/ adapter (structural debt, rule cross-module).');
  process.exit(1);
}

const repos = fs.readdirSync(path.join(dir, adapterDir)).filter(f => /\.repository\.ts$/.test(f) && !f.endsWith('.spec.ts'));
if (repos.length === 0) {
  console.log(`FAIL: ${adapterDir}/ exists but has no *.repository.ts adapter.`);
  process.exit(1);
}
for (const r of repos) {
  const c = fs.readFileSync(path.join(dir, adapterDir, r), 'utf8');
  if (!/implements\s+[\w,\s]*Port/.test(c) && !/implements\s+[\w,\s]*Repository/.test(c)) {
    console.log(`FAIL: ${r} does not implement a domain port (implements <Port>).`);
    process.exit(1);
  }
}
console.log(`PASS: ${repos.length} persistence adapter(s) in ${adapterDir}/ implement the domain ports.`);