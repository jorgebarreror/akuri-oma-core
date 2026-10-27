#!/usr/bin/env ts-node
/**
 * Tool: check-core-ghost-folders
 * en: Verifies every folder under application/use-cases/core/ maps to a real entity in
 *     domain/entities/ (no ghost folders).
 * es: Verifica que cada carpeta bajo application/use-cases/core/ corresponde a una entidad real.
 * USAGE: ts-node check-core-ghost-folders.ts <core-dir> <entities-dir>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const coreDir = process.argv[2];
const entitiesDir = process.argv[3];
if (!coreDir || !entitiesDir) { console.error('USAGE: check-core-ghost-folders.ts <core-dir> <entities-dir>'); process.exit(2); }

if (!fs.existsSync(coreDir)) { console.log('FAIL: core/ folder missing.'); process.exit(1); }
const entityStems = fs.existsSync(entitiesDir)
  ? fs.readdirSync(entitiesDir).filter(f => /\.entity\.ts$/.test(f)).map(f => f.replace(/\.entity\.ts$/, ''))
  : [];

const ghost = fs.readdirSync(coreDir, { withFileTypes: true })
  .filter(e => e.isDirectory())
  .map(e => e.name)
  .filter(name => !entityStems.some(s => name.includes(s) || s.includes(name)));

if (ghost.length > 0) {
  console.log(`FAIL: ghost core folder(s) without a domain entity: ${ghost.join(', ')}.`);
  process.exit(1);
}
console.log('PASS: every core folder maps to a real domain entity.');