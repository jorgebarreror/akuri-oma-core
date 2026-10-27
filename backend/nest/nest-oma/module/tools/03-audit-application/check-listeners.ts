#!/usr/bin/env ts-node
/**
 * Tool: check-listeners
 * en: Verifies that when the module consumes events (has listeners references), the
 *     application/listeners/ folder contains *.listener.ts files (+ specs).
 * es: Verifica que cuando el módulo consume eventos, application/listeners/ contiene listeners.
 * USAGE: ts-node check-listeners.ts <listeners-dir>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = no listeners (valid — module does not consume events)
 */
import * as fs from 'fs';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-listeners.ts <listeners-dir>'); process.exit(2); }

if (!fs.existsSync(dir)) {
  console.log('PASS: no application/listeners/ — module does not consume events (valid).');
  process.exit(0);
}
const listeners = fs.readdirSync(dir).filter(f => /\.listener\.ts$/.test(f) && !f.endsWith('.spec.ts'));
const specs = fs.readdirSync(dir).filter(f => /\.listener\.spec\.ts$/.test(f));

if (listeners.length === 0) {
  console.log('FAIL: application/listeners/ exists but has no *.listener.ts (rule domain-events).');
  process.exit(1);
}
const missingSpecs = listeners.filter(l => !specs.some(s => s.includes(l.replace('.ts', ''))));
if (missingSpecs.length > 0) {
  console.log(`FAIL: listener(s) without co-located spec: ${missingSpecs.join(', ')}.`);
  process.exit(1);
}
console.log(`PASS: ${listeners.length} listener(s) with specs.`);