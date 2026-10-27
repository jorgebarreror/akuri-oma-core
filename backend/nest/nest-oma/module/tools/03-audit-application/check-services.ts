#!/usr/bin/env ts-node
/**
 * Tool: check-services
 * en: Verifies application/services/ contains *.service.ts (+ specs) when present. A module
 *     without services is valid (no logic shared by ≥2 use cases).
 * es: Verifica que application/services/ contiene *.service.ts (+ specs) si existe.
 * USAGE: ts-node check-services.ts <services-dir>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = no services (valid)
 */
import * as fs from 'fs';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-services.ts <services-dir>'); process.exit(2); }

if (!fs.existsSync(dir)) {
  console.log('PASS: no application/services/ — no logic shared by ≥2 use cases (valid).');
  process.exit(0);
}
const services = fs.readdirSync(dir).filter(f => /\.service\.ts$/.test(f) && !f.endsWith('.spec.ts'));
const specs = fs.readdirSync(dir).filter(f => /\.service\.spec\.ts$/.test(f));
if (services.length === 0) {
  console.log('FAIL: application/services/ exists but has no *.service.ts.');
  process.exit(1);
}
const missingSpecs = services.filter(s => !specs.some(sp => sp.includes(s.replace('.ts', ''))));
if (missingSpecs.length > 0) {
  console.log(`FAIL: service(s) without co-located spec: ${missingSpecs.join(', ')}.`);
  process.exit(1);
}
console.log(`PASS: ${services.length} service(s) with specs.`);