#!/usr/bin/env ts-node
/**
 * Tool: check-lifecycle-only
 * en: Verifies a lifecycle/<entity>/ folder contains ONLY lifecycle verbs. A non-lifecycle use
 *     case here is CRITICAL.
 * es: Verifica que una carpeta lifecycle/<entity>/ contiene SOLO verbos de ciclo de vida.
 * USAGE: ts-node check-lifecycle-only.ts <lifecycle-folder>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-lifecycle-only.ts <lifecycle-folder>'); process.exit(2); }

const LIFECYCLE = new Set(['soft-delete', 'archive', 'restore', 'suspend', 'purge']);
if (!fs.existsSync(dir)) { console.log(`FAIL: lifecycle folder not found: ${dir}`); process.exit(1); }
const files = fs.readdirSync(dir).filter(f => /\.use-case\.ts$/.test(f) && !f.endsWith('.spec.ts'));

// *.lifecycle.use-case.ts = the shared BaseLifecycleUseCase (org-aware base) the verbs extend — allowed.
const bad = files.filter(f => {
  const verb = f.replace(/\.use-case\.ts$/, '').split('.').slice(-1)[0];
  return !LIFECYCLE.has(verb) && verb !== 'lifecycle';
});
if (bad.length > 0) {
  console.log(`FAIL: non-lifecycle use case(s) in lifecycle/: ${bad.join(', ')}.`);
  process.exit(1);
}
console.log('PASS: lifecycle/ contains only lifecycle verbs.');