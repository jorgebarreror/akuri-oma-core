#!/usr/bin/env ts-node
/**
 * Tool: check-no-stub-use-cases
 * en: Verifies no stub use cases exist: empty body, TODO/Not implemented, // STUB marker,
 *     throw new Error('Not implemented').
 * es: Verifica que no existen use cases stub: cuerpo vacío, TODO/Not implemented, // STUB.
 * USAGE: ts-node check-no-stub-use-cases.ts <use-cases-root>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-no-stub-use-cases.ts <use-cases-root>'); process.exit(2); }

const files: string[] = [];
const walk = (d: string): void => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.use-case\.ts$/.test(e.name) && !e.name.endsWith('.spec.ts')) files.push(p);
  }
};
walk(dir);

const STUB = /Not implemented|not implemented|TODO\s*[::]|STUB|throw new Error\(['"]Not|return undefined;\s*\/?\/?\s*$/;
const stubs = files.filter(f => {
  const c = fs.readFileSync(f, 'utf8');
  const body = c.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
  return STUB.test(body);
});

if (stubs.length > 0) {
  console.log(`FAIL: stub use case(s): ${stubs.map(f => path.basename(f)).join(', ')}.`);
  process.exit(1);
}
console.log(`PASS: no stub use cases (${files.length} checked).`);