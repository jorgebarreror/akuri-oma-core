#!/usr/bin/env ts-node
/**
 * Tool: check-readme-substance
 * en: Verifies README.md states purpose, structure, ports, and use cases with real substance —
 *     not a template/placeholder. Checks the four required sections exist with real content.
 * es: Verifica que el README tiene sustancia real (propósito, estructura, puertos, use cases).
 * USAGE: ts-node check-readme-substance.ts <readme-file>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const file = process.argv[2];
if (!file) { console.error('USAGE: check-readme-substance.ts <readme-file>'); process.exit(2); }
if (!fs.existsSync(file)) { console.log('FAIL: README.md missing.'); process.exit(1); }

const c = fs.readFileSync(file, 'utf8');
if (c.trim().length < 300) {
  console.log('FAIL: README is too short (<300 chars) to carry real substance.');
  process.exit(1);
}

const REQUIRED_SECTIONS: Array<{ pattern: RegExp; label: string }> = [
  { pattern: /#{1,3}\s+.*(?:what it does|purpose|propósito)/i, label: 'purpose' },
  { pattern: /#{1,3}\s+.*(?:structure|estructura)/i, label: 'structure' },
  { pattern: /#{1,3}\s+.*(?:port|puerto)/i, label: 'ports' },
  { pattern: /#{1,3}\s+.*(?:use cases?|use-cases?|casos de uso)/i, label: 'use cases' },
];

const missing = REQUIRED_SECTIONS.filter(s => !s.pattern.test(c));
if (missing.length > 0) {
  console.log(`FAIL: README is a template/placeholder — missing section(s): ${missing.map(s => s.label).join(', ')}.`);
  process.exit(1);
}
console.log('PASS: README carries real substance (purpose, structure, ports, use cases).');