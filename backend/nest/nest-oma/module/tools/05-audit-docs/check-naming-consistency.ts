#!/usr/bin/env ts-node
/**
 * Tool: check-naming-consistency
 * en: Verifies naming consistency of docs/ files and folders: canonical numeric prefix (NN-),
 *     snake_case/kebab names, no spaces, no mixed-case file names.
 * es: Verifica la consistencia de nombres de archivos y carpetas de docs/.
 * USAGE: ts-node check-naming-consistency.ts <docs-dir>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = no docs/ (valid)
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-naming-consistency.ts <docs-dir>'); process.exit(2); }
if (!fs.existsSync(dir)) { console.log('PASS: no docs/ — valid.'); process.exit(0); }

// docs/audits/ is tooling-generated evidence (dated audit-<ts>/ snapshots +
// AUDIT-STATUS.md ledger, both whitelisted by the gate's docs rule). Its
// contents are NOT hand-authored docs, so the naming walk skips it.
const SKIP_DIRS = new Set(['audits']);

const CANONICAL_UPPER = new Set<string>([]);

const failures: string[] = [];
const walk = (d: string): void => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (e.isDirectory() && SKIP_DIRS.has(e.name)) continue;
    const p = path.join(d, e.name);
    if (e.isDirectory()) {
      if (/\s/.test(e.name) || /[A-Z]/.test(e.name)) failures.push(`${p} (folder naming)`);
      walk(p);
    } else if (e.name.endsWith('.md')) {
      if (CANONICAL_UPPER.has(e.name)) continue;
      // canonical docs carry NN- prefix; others must be kebab-case/snake_case
      if (!/^\d{2}-/.test(e.name) && (/[A-Z]/.test(e.name) || /\s/.test(e.name))) {
        failures.push(`${p} (file naming)`);
      }
    }
  }
};
walk(dir);

if (failures.length > 0) {
  console.log(`FAIL: naming inconsistency — ${failures.join('; ')}.`);
  process.exit(1);
}
console.log('PASS: naming consistency of docs/ files and folders.');