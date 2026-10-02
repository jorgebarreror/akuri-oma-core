#!/usr/bin/env ts-node
/**
 * Tool: check-cross-module-imports
 * en: Verifies the ports-only rule across the WHOLE module (domain, application,
 *     infrastructure), not only infrastructure/. Mirrors the gate coupling.rule.ts
 *     byte-for-byte in behaviour so STEP 04 and STEP 06 agree:
 *       - ONLY absolute `@/modules/...` imports are inspected (relative imports
 *         are always intra-module → skip).
 *       - The imported module ROOT is resolved from the filesystem via
 *         `resolveModuleRoot` (longest prefix that owns a `<name>.module.ts`),
 *         so self-imports and shared infra (utility/system-initializer/file →
 *         @/shared, @/core) are never flagged.
 *       - LEGAL cross-module subpaths: module file (#.module), domain/ports/,
 *         domain/contracts/ports-repository/, domain/contracts/ports-gateway/,
 *         application/handlers/, application/listeners/.
 *       - Adapters and handlers/listeners are the hexagonal bridge → exempt.
 *       - Type-only imports (`import type`, md extends) → exempt.
 *     FAIL only on true CRITICAL coupling violations. Shared-port WARNING/INFO
 *     hints reported by the gate do not fail this check (parity with gate).
 * es: Evalúa la regla ports-only en TODO el módulo replicando coupling.rule.ts
 *     del gate: solo imports absolutos @/modules/, root resuelto por filesystem,
 *     exime .module / domain/ports/ / contracts / handlers / listeners / adapters.
 * USAGE: ts-node check-cross-module-imports.ts <moduleRoot>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const moduleRoot = path.resolve(process.argv[2] || '.');
if (!fs.existsSync(moduleRoot)) { console.error('USAGE: check-cross-module-imports.ts <moduleRoot>'); process.exit(2); }

// Shared infra — importing these is always legal (not business modules).
const SHARED_INFRA = new Set(['utility', 'system-initializer', 'file']);

// Backend modules root (src/modules). Walk up from moduleRoot.
const MODULES_DIR = (() => {
  let dir = moduleRoot;
  while (path.dirname(dir) !== dir) {
    if (path.basename(dir) === 'modules' && fs.existsSync(dir)) return dir;
    dir = path.dirname(dir);
  }
  return moduleRoot;
})();

/** Recursively find all .ts files (excluding specs) — mirrors gate findTsFiles. */
function findTsFiles(dir: string, result: string[] = []): string[] {
  if (!fs.existsSync(dir)) return result;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory() && entry.name !== 'node_modules') {
      findTsFiles(fullPath, result);
    } else if (entry.isFile() && entry.name.endsWith('.ts') && !entry.name.endsWith('.spec.ts')) {
      result.push(fullPath);
    }
  }
  return result;
}

/** Longest prefix owning a <name>.module.ts — mirrors gate resolveModuleRoot. */
function resolveModuleRoot(relPath: string): string | null {
  const segments = relPath.split('/').filter(Boolean);
  for (let i = segments.length; i >= 1; i--) {
    const candidate = segments.slice(0, i);
    const dir = path.join(MODULES_DIR, ...candidate);
    if (fs.existsSync(path.join(dir, `${candidate[candidate.length - 1]}.module.ts`))) {
      return candidate.join('/');
    }
  }
  return null;
}

/** Mirrors gate isLegalSubpath. */
function isLegalSubpath(subpath: string): boolean {
  if (!subpath) return true;
  const lastSegment = subpath.split('/').filter(Boolean).pop() || '';
  if (lastSegment.match(/^[a-z0-9-]+\.module$/)) return true;
  if (subpath.includes('/domain/ports/')) return true;
  if (subpath.includes('/domain/contracts/ports-repository/')) return true;
  if (subpath.includes('/domain/contracts/ports-gateway/')) return true;
  if (subpath.includes('/application/handlers/') || subpath.includes('/application/listeners/')) return true;
  return false;
}

const name = path.basename(moduleRoot);
const violations: string[] = [];

for (const file of findTsFiles(moduleRoot)) {
  const relPath = path.relative(moduleRoot, file).split(path.sep).join('/');
  const isAdapter = relPath.includes('infrastructure/adapters/');
  const isHandler = relPath.includes('application/handlers/') || relPath.includes('application/listeners/');
  const lines = fs.readFileSync(file, 'utf8').split('\n');

  let pendingTypeImport = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/import\s+type\b/.test(line)) pendingTypeImport = true;
    if (pendingTypeImport && line.trim().endsWith(';')) pendingTypeImport = false;
    if (!line.includes('from ')) continue;
    if (line.match(/import\s+type\s/) || line.match(/import\s*\{\s*type\s/)) continue;
    if (pendingTypeImport && /^\s*}\s*from\b/.test(line)) continue;

    // Absolute @/modules/... cross-module import — mirror gate regex exactly.
    const absCrossMatch = line.match(/from\s+['"]@\/modules\/([^'"]+)['"]/);
    if (!absCrossMatch) continue;
    const relImport = absCrossMatch[1];
    const importedRoot = resolveModuleRoot(relImport);
    if (!importedRoot) continue; // not a module import (shared/utility/etc.)
    const importedModule = importedRoot.split('/').slice(-2).join('/');
    const subpathOnly = '/' + relImport.split('/').slice(importedRoot.split('/').length).join('/');

    // Skip self-references (same module name, any depth).
    if (importedRoot === name || importedModule === name || fullPathEnds(importedRoot, name)) continue;
    if (SHARED_INFRA.has(importedModule)) continue;

    if (isLegalSubpath(subpathOnly)) continue;
    if (isAdapter || isHandler) continue;
    violations.push(`${relPath}:${i + 1} -> @/modules/${importedRoot}${subpathOnly || ''}`);
  }
}

function fullPathEnds(importedRoot: string, moduleName: string): boolean {
  return importedRoot.split('/').pop() === moduleName;
}

if (violations.length > 0) {
  console.log(`FAIL: Illegal cross-module import(s) (only .module.ts and domain/ports/ allowed): ${violations.join('; ')} (rule coupling).`);
  process.exit(1);
}
console.log('PASS: no cross-module imports except via .module.ts/domain/ports/adapters (rule coupling).');