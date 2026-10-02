#!/usr/bin/env ts-node
/**
 * Tool: check-errors-barrel
 * en: Verifies the domain/errors/ folder has an index.ts barrel that re-exports all error files.
 * es: Verifica que domain/errors/ tiene un barrel index.ts que re-exporta todos los errores.
 * USAGE: ts-node check-errors-barrel.ts <errors-dir>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-errors-barrel.ts <errors-dir>'); process.exit(2); }

const indexFile = path.join(dir, 'index.ts');
if (!fs.existsSync(indexFile)) {
  console.log('FAIL: domain/errors/ lacks the index.ts barrel.');
  process.exit(1);
}

const barrel = fs.readFileSync(indexFile, 'utf8');
const errorFiles = fs.readdirSync(dir).filter(f => /\.errors\.ts$/.test(f));

const uncovered = errorFiles.filter(f => !barrel.includes(f.replace('.ts', '')));
if (uncovered.length > 0) {
  console.log(`FAIL: index.ts does not re-export: ${uncovered.join(', ')}.`);
  process.exit(1);
}
console.log(`PASS: index.ts barrel re-exports all ${errorFiles.length} error file(s).`);