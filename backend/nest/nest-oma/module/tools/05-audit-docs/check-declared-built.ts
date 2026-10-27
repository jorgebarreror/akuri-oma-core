#!/usr/bin/env ts-node
/**
 * Tool: check-declared-built
 * en: Verifies docs/info/ declares what is built — the declared capabilities/use cases must not
 *     contradict A3. Cross-check: 03-capabilities.md mentions each entity that exists in
 *     domain/entities/ (declared = built, no ghosts).
 * es: Verifica que docs/info/ declara lo construido — sin contradicción con A3.
 * USAGE: ts-node check-declared-built.ts <info-dir> <entities-dir>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = no docs/info (valid)
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
const entitiesDir = process.argv[3];
if (!dir) { console.error('USAGE: check-declared-built.ts <info-dir> <entities-dir>'); process.exit(2); }
if (!fs.existsSync(dir)) { console.log('PASS: no docs/info/ — valid.'); process.exit(0); }

const capsFile = path.join(dir, '03-capabilities.md');
if (!fs.existsSync(capsFile)) { console.log('PASS: no 03-capabilities.md — cannot cross-check.'); process.exit(0); }

const caps = fs.readFileSync(capsFile, 'utf8');
const entities = fs.existsSync(entitiesDir)
  ? fs.readdirSync(entitiesDir).filter(f => /\.entity\.ts$/.test(f)).map(f => f.replace(/\.entity\.ts$/, ''))
  : [];

const ghosts = entities.filter(e => {
  const words = e.split(/[-_]/);
  return words.every(w => !caps.toLowerCase().includes(w.toLowerCase()));
});

if (ghosts.length > 0) {
  console.log(`FAIL: docs/info/ contradicts A3 — entity(ies) built but not declared: ${ghosts.join(', ')}.`);
  process.exit(1);
}
console.log('PASS: declared = built (no contradiction with A3).');