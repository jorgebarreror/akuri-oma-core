#!/usr/bin/env ts-node
/**
 * Tool: check-no-repository-in-domain
 * en: Verifies no *.repository.ts exists under domain/ (repositories live in infrastructure/).
 * es: Verifica que no existe *.repository.ts bajo domain/ (los repositorios viven en infrastructure/).
 * USAGE: ts-node check-no-repository-in-domain.ts <domain-dir>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const domainDir = process.argv[2];
if (!domainDir) { console.error('USAGE: check-no-repository-in-domain.ts <domain-dir>'); process.exit(2); }

const found: string[] = [];
const walk = (d: string): void => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.repository\.ts$/.test(e.name)) found.push(p);
  }
};
walk(domainDir);

if (found.length > 0) {
  console.log(`FAIL: repository under domain/: ${found.join(', ')} — repositories live in infrastructure/.`);
  process.exit(1);
}
console.log('PASS: no persistence (repository) under domain/. (rule domain-pure)');