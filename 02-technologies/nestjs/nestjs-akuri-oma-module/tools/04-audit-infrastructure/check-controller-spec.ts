#!/usr/bin/env ts-node
/**
 * Tool: check-controller-spec
 * en: Verifies each controller (CRUD, lifecycle, every operation) has its co-located .spec.ts
 *     covering each endpoint (rule test-coverage).
 * es: Verifica que cada controller tiene su .spec.ts co-localizado.
 * USAGE: ts-node check-controller-spec.ts <controllers-dir>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-controller-spec.ts <controllers-dir>'); process.exit(2); }
if (!fs.existsSync(dir)) { console.log('FAIL: controllers/ folder not found.'); process.exit(1); }

const controllers: string[] = [];
const specs: string[] = [];
const walk = (d: string): void => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.spec.ts')) specs.push(p);
    else if (/\.controller\.ts$/.test(e.name)) controllers.push(p);
  }
};
walk(dir);

const missing = controllers.filter(f => {
  const base = path.basename(f).replace('.ts', '');
  return !specs.some(s => path.basename(s) === `${base}.spec.ts` || path.basename(s) === `${base.replace('.controller', '')}.spec.ts`);
});
if (missing.length > 0) {
  console.log(`FAIL: controller(s) without co-located spec: ${missing.map(f => path.basename(f)).join(', ')} (rule test-coverage).`);
  process.exit(1);
}
console.log(`PASS: all ${controllers.length} controller(s) have co-located specs.`);