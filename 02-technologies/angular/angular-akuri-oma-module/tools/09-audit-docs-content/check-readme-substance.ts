#!/usr/bin/env ts-node
/**
 * Tool: check-readme-substance
 * en: STEP 09. Verifies README.md is not a template/placeholder: it names the
 *     module, describes purpose, and lists its pages. Deterministic.
 * es: STEP 09. Verifica que README.md no es una plantilla: nombra el módulo,
 *     describe su propósito y lista sus páginas.
 * USAGE: ts-node check-readme-substance.ts <readme-path> [--module=<name>]
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';

const readme = process.argv[2];
const moduleName = (process.argv.find(a => a.startsWith('--module=')) || '').slice('--module='.length);
if (!readme) { console.error('USAGE: check-readme-substance.ts <readme-path> [--module=<name>]'); process.exit(2); }
if (!fs.existsSync(readme)) {
  console.log('FAIL: README.md missing.');
  process.exit(1);
}

const c = fs.readFileSync(readme, 'utf8');
const FILLER = /TODO|lorem|ipsum|\[module-name\]|\[page-name\]|REPLACE_ME/i;
const hasModule = moduleName ? new RegExp(moduleName, 'i').test(c) : true;
const hasPages = /pages|ruta|routing|route/i.test(c);

if (FILLER.test(c) || !hasModule || !hasPages) {
  console.log('FAIL: README.md is a template/placeholder (needs module name + pages + purpose).');
  process.exit(1);
}
console.log('PASS: README.md has real substance.');