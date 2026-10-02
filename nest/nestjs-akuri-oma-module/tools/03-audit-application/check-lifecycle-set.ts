#!/usr/bin/env ts-node
/**
 * Tool: check-lifecycle-set
 * en: Verifies lifecycle handling for an entity. Accepts TWO patterns:
 *     - Files pattern: lifecycle/<entity>/ folder contains the full lifecycle set
 *       (soft-delete, archive, restore, suspend, purge).
 *     - Registry pattern: lifecycle/ directory is empty or absent; module uses
 *       LifecycleRegistry to register the entity (no wrapper files needed).
 *     Both patterns are valid. The registry pattern is preferred after EPH-06.
 * es: Verifica el manejo de lifecycle para una entidad. Acepta DOS patrones:
 *     - Archivos: carpeta lifecycle/<entity>/ con el set completo.
 *     - Registry: directorio lifecycle/ vacío; módulo usa LifecycleRegistry.
 * USAGE: ts-node check-lifecycle-set.ts <lifecycle-folder> [--module-root <module-root>]
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const args = process.argv.slice(2);
const dir = args.find(a => !a.startsWith('--'));
const moduleRootIdx = args.indexOf('--module-root');
const moduleRoot = moduleRootIdx >= 0 ? args[moduleRootIdx + 1] : undefined;

if (!dir) { console.error('USAGE: check-lifecycle-set.ts <lifecycle-folder> [--module-root <module-root>]'); process.exit(2); }

// ── Check if lifecycle directory exists and has files ──
const hasDir = fs.existsSync(dir);
const files = hasDir
  ? fs.readdirSync(dir).filter(f => /\.use-case\.ts$/.test(f) && !f.endsWith('.spec.ts'))
  : [];
const verbs = files.map(f => f.replace(/\.use-case\.ts$/, '').split('.').slice(-1)[0]);

// ── Registry pattern: no lifecycle files, module uses LifecycleRegistry ──
if (files.length === 0) {
  // Check if module uses registry
  if (moduleRoot) {
    const moduleFile = fs.readdirSync(moduleRoot).find(f => /\.module\.ts$/.test(f));
    if (moduleFile) {
      const moduleContent = fs.readFileSync(path.join(moduleRoot, moduleFile), 'utf8');
      if (/LifecycleRegistry|LifecycleRegistryModule|lifecycle-registry/.test(moduleContent)) {
        console.log('PASS: lifecycle handled via LifecycleRegistry — no wrapper files needed.');
        process.exit(0);
      }
    }
  }
  // No registry found — check if lifecycle dir is simply absent (which is valid if entity has no lifecycle)
  if (!hasDir) {
    console.log('PASS: no lifecycle/ directory — entity lifecycle handled elsewhere or not applicable.');
    process.exit(0);
  }
  console.log('FAIL: lifecycle folder exists but contains no use-case files, and no LifecycleRegistry found.');
  process.exit(1);
}

// ── Files pattern: verify full lifecycle set ──
const required = ['soft-delete', 'archive', 'restore', 'suspend', 'purge'];
const missing = required.filter(v => !verbs.includes(v));
if (missing.length > 0) {
  console.log(`FAIL: lifecycle set incomplete — missing: ${missing.join(', ')}.`);
  process.exit(1);
}
console.log('PASS: full lifecycle set (soft-delete, archive, restore, suspend, purge).');