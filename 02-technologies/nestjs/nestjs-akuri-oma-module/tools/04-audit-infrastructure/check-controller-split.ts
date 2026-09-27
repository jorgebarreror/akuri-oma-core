#!/usr/bin/env ts-node
/**
 * Tool: check-controller-split
 * en: Verifies controllers are separated by concern — never a monolithic controller per module
 *     (rule 4.1). A monolithic <module>.controller.ts in the controllers/ root is CRITICAL.
 * es: Verifica que los controllers están separados por concern — nunca un controller monolítico.
 * USAGE: ts-node check-controller-split.ts <controllers-dir>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-controller-split.ts <controllers-dir>'); process.exit(2); }
if (!fs.existsSync(dir)) { console.log('FAIL: controllers/ folder not found.'); process.exit(1); }

const files = fs.readdirSync(dir, { withFileTypes: true })
  .filter(e => e.isFile() && /\.controller\.ts$/.test(e.name) && !e.name.endsWith('.spec.ts'))
  .map(e => e.name);

const mono = files.filter(f => !/\.(crud|lifecycle)\.controller\.ts$/.test(f) && !fs.existsSync(path.join(dir, 'operation')));
if (mono.length > 0) {
  console.log(`FAIL: monolithic controller(s): ${mono.join(', ')} — split per rule 4.1 (crud / lifecycle / operation).`);
  process.exit(1);
}
console.log('PASS: controllers separated by concern (no monolithic controller per module).');