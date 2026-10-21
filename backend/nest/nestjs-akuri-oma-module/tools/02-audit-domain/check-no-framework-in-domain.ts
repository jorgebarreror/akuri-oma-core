#!/usr/bin/env ts-node
/**
 * Tool: check-no-framework-in-domain
 * en: Verifies no HTTP/framework artifacts under domain/ (no controllers, DTOs, adapters).
 * es: Verifica que no hay artefactos HTTP/framework bajo domain/ (sin controllers, DTOs, adapters).
 * USAGE: ts-node check-no-framework-in-domain.ts <domain-dir>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const domainDir = process.argv[2];
if (!domainDir) { console.error('USAGE: check-no-framework-in-domain.ts <domain-dir>'); process.exit(2); }

const violations: string[] = [];
const walk = (d: string): void => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) {
      if (/controller|adapter|dto/.test(e.name)) violations.push(p);
      walk(p);
    } else if (e.name.endsWith('.ts') && !e.name.endsWith('.spec.ts')) {
      const c = fs.readFileSync(p, 'utf8');
      if (/@nestjs|@Controller|@Get\(|@Post\(|@Patch\(|@Delete\(/.test(c)) violations.push(p);
    }
  }
};
walk(domainDir);

if (violations.length > 0) {
  console.log(`FAIL: framework artifact under domain/: ${violations.join(', ')} (rule domain-pure).`);
  process.exit(1);
}
console.log('PASS: no HTTP/framework artifacts under domain/. (rule domain-pure)');