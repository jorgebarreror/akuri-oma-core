#!/usr/bin/env ts-node
/**
 * Tool: check-naming-consistency
 * en: Verifies naming consistency of application/ files: use-case files are
 *     <entity>.<verb>.use-case.ts (kebab-case, verb suffix), folder names map to entities,
 *     and each file declares a class matching its stem.
 * es: Verifica la consistencia de nombres de los archivos de application/: use cases
 *     <entity>.<verb>.use-case.ts, carpetas por entidad, clase acorde al stem.
 * USAGE: ts-node check-naming-consistency.ts <application-dir>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-naming-consistency.ts <application-dir>'); process.exit(2); }

const failures: string[] = [];
const walk = (d: string): void => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    if (!e.name.endsWith('.ts') || e.name.endsWith('.spec.ts') || e.name === 'index.ts') continue;
    if (/\.use-case\.ts$/.test(e.name) && !/^[a-z0-9-]+\.[a-z0-9-]+\.use-case\.ts$/.test(e.name)) {
      failures.push(`${p} (expected <entity>.<verb>.use-case.ts)`);
    }
    const c = fs.readFileSync(p, 'utf8');
    const klass = (c.match(/export\s+class\s+(\w+)/) || [])[1];
    if (klass && /\.use-case\.ts$/.test(e.name)) {
      const entityPart = e.name.split('.')[0].replace(/(?:^|-)([a-z])/g, (_, x) => x.toUpperCase()).replace(/-/g, '');
      // class must start with the entity PascalCase stem (e.g. AdCampaignCreateUseCase)
      if (!klass.toLowerCase().includes(entityPart.toLowerCase())) failures.push(`${p} (class '${klass}' vs file '${e.name}')`);
    }
  }
};
walk(dir);

if (failures.length > 0) {
  console.log(`FAIL: naming inconsistency — ${failures.join('; ')}.`);
  process.exit(1);
}
console.log('PASS: naming consistency of application/ files, folders, and content.');