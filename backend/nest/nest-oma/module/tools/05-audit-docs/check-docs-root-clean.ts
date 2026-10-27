#!/usr/bin/env ts-node
/**
 * Tool: check-docs-root-clean
 * en: Verifies the docs/ root contains ONLY error-catalog.md + README.md — no AUDIT.md, no en/,
 *     no es/, no loose files. Audit reports live in docs/audits/ (via how-to-report-audit).
 * es: Verifica que la raíz de docs/ contiene SOLO error-catalog.md + README.md — sin AUDIT.md,
 *     sin en/, sin es/. Las auditorías viven en docs/audits/.
 * USAGE: ts-node check-docs-root-clean.ts <docs-dir>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = no docs/ (valid)
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-docs-root-clean.ts <docs-dir>'); process.exit(2); }
if (!fs.existsSync(dir)) { console.log('PASS: no docs/ — valid.'); process.exit(0); }

const ALLOWED_FILES = new Set(['error-catalog.md', 'README.md']);
const ALLOWED_DIRS = new Set(['info', 'audits']);

const entries = fs.readdirSync(dir, { withFileTypes: true });
const bad: string[] = [];
for (const e of entries) {
  if (e.isDirectory()) {
    if (!ALLOWED_DIRS.has(e.name)) bad.push(`${e.name}/`);
  } else if (e.isFile()) {
    if (!ALLOWED_FILES.has(e.name)) bad.push(e.name);
  }
}
if (bad.length > 0) {
  console.log(`FAIL: unexpected artifact(s) in the docs/ root: ${bad.join(', ')}.`);
  process.exit(1);
}
console.log('PASS: docs/ root clean (only error-catalog.md + README.md, info/).');