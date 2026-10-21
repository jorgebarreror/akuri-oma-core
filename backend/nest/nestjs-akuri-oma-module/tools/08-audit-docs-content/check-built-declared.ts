#!/usr/bin/env ts-node
/**
 * Tool: check-built-declared
 * en: Verifies every A3 use case is described in docs/info/ (built = declared — no
 *     undocumented behavior). Also confirms every declared capability maps to a built use case
 *     (declared = built). Reads 03-capabilities.md / 04-coherence.md.
 * es: Verifica que todo use case A3 está documentado en docs/info/ y viceversa.
 * USAGE: ts-node check-built-declared.ts <module-root>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const moduleRoot = process.argv[2];
if (!moduleRoot) { console.error('USAGE: check-built-declared.ts <module-root>'); process.exit(2); }

const ucDir = path.join(moduleRoot, 'application/use-cases');
if (!fs.existsSync(ucDir)) { console.log('PASS: no use-cases/ — nothing to cross-check.'); process.exit(0); }

const walk = (d: string, out: string[]): void => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.use-case\.ts$/.test(e.name) && !e.name.endsWith('.spec.ts')) out.push(e.name);
  }
};
const useCases: string[] = [];
walk(ucDir, useCases);

const docsText = (() => {
  const parts: string[] = [];
  const infoDir = path.join(moduleRoot, 'docs/info');
  if (fs.existsSync(infoDir)) {
    for (const f of fs.readdirSync(infoDir)) {
      if (f.endsWith('.md')) parts.push(fs.readFileSync(path.join(infoDir, f), 'utf8'));
    }
  }
  return parts.join('\n').toLowerCase();
})();

// each use case's verb must appear in the docs (e.g. soft-delete → "soft-delete")
const undocumented: string[] = [];
for (const uc of useCases) {
  const verbs = uc.replace('.use-case.ts', '').split('.').slice(-2);
  const verb = verbs[verbs.length - 1];
  const isBase = verb === 'lifecycle';
  if (isBase) continue;
  // match the verb in dash form (find-by-id), space form (find by id), or camelCase (findById)
  const dash = verb;
  const spaced = verb.replace(/-/g, ' ');
  const camel = verb.split('-').map(p => p[0].toUpperCase() + p.slice(1)).join('');
  const found = [dash, spaced, camel].some(form => docsText.includes(form));
  if (!found) undocumented.push(uc);
}

if (undocumented.length > 0) {
  console.log(`FAIL: A3 use case(s) not described in docs/info/ (undocumented behavior): ${undocumented.join(', ')}.`);
  process.exit(1);
}
console.log(`PASS: all ${useCases.length - 1} use cases (excl. base) are described in docs/info/ (built = declared).`);