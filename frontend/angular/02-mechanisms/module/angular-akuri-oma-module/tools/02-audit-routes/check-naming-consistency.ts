#!/usr/bin/env ts-node
/**
 * Tool: check-naming-consistency
 * en: STEP 02/03/04/06. Verifies naming consistency inside a scope:
 *     every folder/file under the scope uses the module/page kebab stem —
 *     no PascalCase file names, no underscores, no uppercase in file names.
 *     Deterministic (regex on file names).
 * es: Verifica consistencia de nombres: stems kebab, sin mayúsculas en
 *     nombres de archivo, sin guiones bajos.
 * USAGE: ts-node check-naming-consistency.ts <path> [--scope=<name>]
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
const scope = (process.argv.find(a => a.startsWith('--scope=')) || '--scope=files').slice('--scope='.length);
if (!dir) { console.error('USAGE: check-naming-consistency.ts <path> [--scope=<name>]'); process.exit(2); }

if (!fs.existsSync(dir)) {
  console.log(`FAIL: path does not exist: ${dir}`);
  process.exit(1);
}

const ALLOWED_UPPER = new Set(['README.md', 'README.MD', 'LICENSE', 'LICENSE.md']);
const bad: string[] = [];
const walk = (d: string): void => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (e.name.startsWith('.') || e.name === 'node_modules' || e.name === 'dist') continue;
    const p = path.join(d, e.name);
    const base = e.name.replace(/\.[^.]+$/, '');
    if (/[A-Z_ ]/.test(base) && !ALLOWED_UPPER.has(e.name)) bad.push(p);
    if (e.isDirectory()) walk(p);
  }
};
walk(dir);

if (bad.length > 0) {
  console.log(`FAIL (${scope}): naming inconsistency — uppercase/underscore/space in file names: ${bad.slice(0, 10).join(', ')}.`);
  process.exit(1);
}
console.log(`PASS (${scope}): naming is kebab-case consistent.`);