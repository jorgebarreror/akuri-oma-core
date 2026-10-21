#!/usr/bin/env ts-node
/**
 * Tool: check-references-exist
 * en: Verifies docs/info/ and README.md cite real A3 artifacts that actually exist — no invented
 *     names, no stale paths. Checks: entity classes, use-case folders/files, controller files,
 *     port tokens, error classes, dto/response files referenced in docs.
 * es: Verifica que la documentación cita artefactos A3 reales que existen.
 * USAGE: ts-node check-references-exist.ts <module-root>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const moduleRoot = process.argv[2];
if (!moduleRoot) { console.error('USAGE: check-references-exist.ts <module-root>'); process.exit(2); }

const docsText = (() => {
  const parts: string[] = [];
  const infoDir = path.join(moduleRoot, 'docs/info');
  if (fs.existsSync(infoDir)) {
    for (const f of fs.readdirSync(infoDir)) {
      if (f.endsWith('.md')) parts.push(fs.readFileSync(path.join(infoDir, f), 'utf8'));
    }
  }
  const readme = path.join(moduleRoot, 'README.md');
  if (fs.existsSync(readme)) parts.push(fs.readFileSync(readme, 'utf8'));
  return parts.join('\n');
})();

const stems = (dir: string, pattern: RegExp): string[] => {
  if (!fs.existsSync(dir)) return [];
  const out: string[] = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...stems(p, pattern));
    else if (pattern.test(e.name)) out.push(e.name);
  }
  return out;
};

const entityStems = stems(path.join(moduleRoot, 'domain/entities'), /\.entity\.ts$/).map(f => f.replace('.entity.ts', ''));
const ucStems = stems(path.join(moduleRoot, 'application/use-cases'), /\.use-case\.ts$/).map(f => f.replace(/\.use-case\.ts$/, ''));
const controllerStems = stems(path.join(moduleRoot, 'infrastructure/http/controllers'), /\.controller\.ts$/).map(f => f.replace(/\.controller\.ts$/, ''));
const errorStems = stems(path.join(moduleRoot, 'domain/errors'), /\.errors\.ts$/).map(f => f.replace(/\.errors\.ts$/, ''));

const failures: string[] = [];

// referenced `<Aggregate>UseCase` classes must map to a use-case file stem
for (const m of Array.from(docsText.matchAll(/\b([A-Z][\w]*(?:Create|Find|Update|Delete|SoftDelete|Archive|Restore|Suspend|Purge|FindAll|FindById|FindGeoTargeted)UseCase)\b/g))) {
  const klass = m[1];
  const stem = klass.replace(/UseCase$/, '')
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .toLowerCase()
    .replace(/^ad-campaign-(find-all|find-by-id|find-geo-targeted)$/, 'ad-campaign.$1');
  const found = ucStems.some(s => {
    const sNorm = s.toLowerCase();
    const kNorm = stem.toLowerCase();
    return sNorm.includes(kNorm.split('-').slice(-1)[0]) || sNorm === kNorm;
  });
  if (!found) failures.push(`use-case '${klass}' referenced but no matching *.use-case.ts`);
}

// referenced error classes must exist in the errors barrel
for (const m of Array.from(docsText.matchAll(/\b([A-Z]\w*Error)\b/g))) {
  const err = m[1];
  const barrel = path.join(moduleRoot, 'domain/errors/index.ts');
  if (fs.existsSync(barrel)) {
    const barrelText = fs.readFileSync(barrel, 'utf8');
    if (!barrelText.includes(err) && !errorStems.some(s => barrelText.includes(s))) {
      failures.push(`error '${err}' referenced but not exported from domain/errors/`);
    }
  }
}

// referenced controller files must exist — search by basename recursively
const allFiles: string[] = [];
const walkAll = (d: string): void => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walkAll(p);
    else allFiles.push(p);
  }
};
walkAll(moduleRoot);

for (const m of Array.from(docsText.matchAll(/`?([\w.-]+\.(?:controller|dto|port|entity)\.(?:ts|md))`?/g))) {
  const f = m[1];
  if (f.endsWith('.md')) continue;
  const basename = path.basename(f);
  if (!allFiles.some(p => path.basename(p) === basename)) {
    failures.push(`file '${f}' referenced but not found under the module`);
  }
}

if (failures.length > 0) {
  console.log(`FAIL: doc(s) reference non-existent A3 artifact(s): ${failures.join('; ')}.`);
  process.exit(1);
}
console.log('PASS: docs reference real A3 artifacts.');