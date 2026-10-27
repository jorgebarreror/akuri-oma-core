#!/usr/bin/env ts-node
/**
 * Tool: check-readme-links
 * en: Verifies every path/link referenced in README.md exists — no broken references to
 *     docs/en, docs/es, AUDIT.md (removed), or invented files. Only README.md is checked for
 *     link integrity (not code identifiers).
 * es: Verifica que cada ruta/enlace referenciado en el README existe.
 * USAGE: ts-node check-readme-links.ts <module-root>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const moduleRoot = process.argv[2];
if (!moduleRoot) { console.error('USAGE: check-readme-links.ts <module-root>'); process.exit(2); }

const readme = path.join(moduleRoot, 'README.md');
if (!fs.existsSync(readme)) { console.log('FAIL: README.md missing.'); process.exit(1); }
const c = fs.readFileSync(readme, 'utf8');

// collect backticked paths and markdown links
const refs: Array<{ ref: string; kind: string }> = [];
for (const m of Array.from(c.matchAll(/`([^`]*\.(?:md|ts|json|rules))`/g))) refs.push({ ref: m[1], kind: 'path' });
  for (const m of Array.from(c.matchAll(/\[[^\]]*\]\(([^)]*)\)/g))) {
  const u = m[1];
  if (u.startsWith('http')) continue;
  refs.push({ ref: u.replace(/^\.\//, ''), kind: 'link' });
}

const failures: string[] = [];
for (const r of refs) {
  const ref = r.ref.split('#')[0].split(' ')[0];
  if (!ref.endsWith('.md') && !ref.endsWith('.ts') && !ref.endsWith('.json')) continue;
  // resolve relative to module root; allow absolute-from-src references
  const rel = ref.replace(/^src\/modules\/[^/]+\/[^/]+\//, '');
  const candidates = [
    path.join(moduleRoot, rel),
    path.join(moduleRoot, ref.replace(/^\.\//, '')),
  ];
  if (!candidates.some(p => fs.existsSync(p))) {
    failures.push(`${ref} (${r.kind})`);
  }
}

if (failures.length > 0) {
  console.log(`FAIL: README references non-existent path(s): ${failures.join('; ')}.`);
  process.exit(1);
}
console.log('PASS: every README path/link resolves to a real file.');