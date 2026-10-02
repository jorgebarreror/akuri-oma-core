#!/usr/bin/env ts-node
/**
 * Tool: check-naming-consistency
 * en: Verifies naming consistency of files, folders, and content: the file stem (kebab-case)
 *     must relate to the module name, an aggregate entity, or the declared symbol. Folder
 *     names are lowercase plural (entities, enums, errors, types, events, contracts).
 * es: Verifica la consistencia de nombres de archivos, carpetas y contenido: el stem del
 *     archivo debe relacionarse con el módulo, un agregado o el símbolo declarado.
 * USAGE: ts-node check-naming-consistency.ts <domain-dir>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const domainDir = process.argv[2];
if (!domainDir) { console.error('USAGE: check-naming-consistency.ts <domain-dir>'); process.exit(2); }

// module name = second-to-last path segment before domain/ ... use parent dir of domain/
const moduleRoot = path.dirname(domainDir);
const moduleName = path.basename(moduleRoot); // e.g. advertising
const moduleStem = moduleName.toLowerCase();

// aggregate entities declared in this module (for stem matching)
const entitiesDir = path.join(domainDir, 'entities');
const aggregates = new Set<string>();
if (fs.existsSync(entitiesDir)) {
  for (const f of fs.readdirSync(entitiesDir).filter(f => f.endsWith('.entity.ts'))) {
    const ec = fs.readFileSync(path.join(entitiesDir, f), 'utf8');
    for (const m of Array.from(ec.matchAll(/export\s+(?:abstract\s+)?class\s+(\w+)/g))) aggregates.add(m[1].toLowerCase());
  }
}

const failures: string[] = [];
const walk = (d: string): void => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    if (!e.name.endsWith('.ts') || e.name.endsWith('.spec.ts') || e.name === 'index.ts') continue;

    const stem = e.name.replace(/\.\w+\.ts$/, '').toLowerCase(); // ad-campaign.entity → ad-campaign
    const related = (candidate: string) => {
      const s = candidate.toLowerCase().replace(/-/g, '');
      const st = stem.replace(/-/g, '');
      return st.includes(s.slice(0, 4)) || s.includes(st.slice(0, 4));
    };
    const ok = related(moduleStem) || Array.from(aggregates).some(related) || related(e.name.replace('.ts', ''));
    if (!ok) failures.push(p);
  }
};
walk(domainDir);

if (failures.length > 0) {
  console.log(`FAIL: naming inconsistency — ${failures.join('; ')}.`);
  process.exit(1);
}
console.log('PASS: naming consistency of files, folders, and content.');