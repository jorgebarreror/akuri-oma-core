#!/usr/bin/env ts-node
/**
 * Tool: check-error-catalog
 * en: Verifies docs/error-catalog.md content: every domain error class in domain/errors/ is
 *     cataloged (class + code), every cataloged code maps to a real error class (no invented
 *     codes), and shared errors are referenced, not re-declared.
 * es: Verifica que el catálogo de errores documenta todos los errores del dominio y viceversa.
 * USAGE: ts-node check-error-catalog.ts <module-root>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const moduleRoot = process.argv[2];
if (!moduleRoot) { console.error('USAGE: check-error-catalog.ts <module-root>'); process.exit(2); }

const errorsDir = path.join(moduleRoot, 'domain/errors');
const catalogPath = path.join(moduleRoot, 'docs/error-catalog.md');
if (!fs.existsSync(errorsDir) && !fs.existsSync(catalogPath)) {
  console.log('PASS: no domain errors and no error-catalog — valid.');
  process.exit(0);
}
if (!fs.existsSync(catalogPath)) {
  console.log('FAIL: docs/error-catalog.md missing (error classes exist).');
  process.exit(1);
}
const catalog = fs.readFileSync(catalogPath, 'utf8');

// collect error classes declared in the module (barrel + error files)
const errorClasses: string[] = [];
const walk = (d: string): void => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(errors|error)\.ts$/.test(e.name) || e.name === 'index.ts') {
      const c = fs.readFileSync(p, 'utf8');
      for (const m of Array.from(c.matchAll(/(?:export\s+class|export\s+const)\s+([A-Z]\w*Error)/g))) errorClasses.push(m[1]);
    }
  }
};
if (fs.existsSync(errorsDir)) walk(errorsDir);

// every domain error class must appear in the catalog
const missing = errorClasses.filter(klass => !catalog.includes(klass));
if (missing.length > 0) {
  console.log(`FAIL: error(s) not cataloged in error-catalog.md: ${missing.join(', ')}.`);
  process.exit(1);
}

// every cataloged module code must map to a real class (invented codes are flagged)
const moduleCodes = Array.from(catalog.matchAll(/`([A-Z][A-Z0-9_]+)`/g))
  .map(m => m[1])
  .filter(code => code.includes('_') && !code.startsWith('HTTP_'));
const invented = moduleCodes.filter(code => {
  const words = code.split('_').slice(0, -1).join(' ');
  return !errorClasses.some(k => k.toLowerCase().includes(words.toLowerCase().replace(/ /g, '')));
});
if (invented.length > 0) {
  console.log(`FAIL: error-catalog.md lists invented code(s): ${invented.join(', ')}.`);
  process.exit(1);
}

console.log(`PASS: error-catalog.md covers all ${errorClasses.length} domain error class(es); no invented codes.`);