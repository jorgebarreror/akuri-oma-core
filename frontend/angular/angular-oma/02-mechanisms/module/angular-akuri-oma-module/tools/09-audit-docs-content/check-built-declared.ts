#!/usr/bin/env ts-node
/**
 * Tool: check-built-declared
 * en: STEP 09. Verifies every built page under the module (a folder under
 *     pages/ carrying <name>.page.ts) declares its OWN canonical documentation
 *     in pages/<page>/docs/info/ (01-purpose.md, 02-strategies.md,
 *     03-capabilities.md, 04-coherence.md). Built == declared: a constructed
 *     page must carry its own info; the module docs/info/ must NOT duplicate
 *     per-page docs (each page owns its info). Non-page folders (components/,
 *     shared/) are not pages and are not audited here.
 * es: STEP 09. Verifica que cada página construida (carpeta bajo pages/ con
 *     <name>.page.ts) declara SU PROPIA doc canónica en pages/<page>/docs/info/
 *     (declarado == construido). El docs/info/ del módulo NO debe duplicar docs
 *     por página: cada página es dueña de su info. Carpetas no-página
 *     (components/, shared/) no son páginas y aquí no se auditan.
 * USAGE: ts-node check-built-declared.ts <module-root>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';
import * as path from 'path';

const root = process.argv[2];
if (!root) { console.error('USAGE: check-built-declared.ts <module-root>'); process.exit(2); }

const pagesDir = path.join(root, 'pages');
const pages = fs.existsSync(pagesDir)
  ? fs.readdirSync(pagesDir, { withFileTypes: true })
      .filter(e => e.isDirectory() && fs.existsSync(path.join(pagesDir, e.name, e.name + '.page.ts')))
      .map(e => e.name)
  : [];

const canonical = ['01-purpose.md', '02-strategies.md', '03-capabilities.md', '04-coherence.md'];
const missing: string[] = [];
for (const p of pages) {
  const pageInfoDir = path.join(pagesDir, p, 'docs', 'info');
  if (!fs.existsSync(pageInfoDir)) {
    missing.push(`${p}/docs/info/ (no own docs)`);
    continue;
  }
  for (const f of canonical) {
    if (!fs.existsSync(path.join(pageInfoDir, f))) missing.push(`${p}/docs/info/${f}`);
  }
}
if (missing.length > 0) {
  console.log(`FAIL: built page(s) without their own canonical docs/info/: ${missing.join(', ')}.`);
  process.exit(1);
}
console.log(`PASS: every built page (${pages.length}) owns its canonical docs/info/.`);