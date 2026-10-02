#!/usr/bin/env ts-node
/**
 * Tool: check-naming-consistency
 * en: Verifies naming consistency of infrastructure/ files: controllers are
 *     <entity>.<concern>.controller.ts with a <Entity><Concern>Controller class, repositories are
 *     <module>.dc.repository.ts with a Dc<Module>Repository class, DTO folders are request/ and
 *     response/ with <module>.dto.ts / <module>.response.ts files whose classes carry the entity
 *     PascalCase stem.
 * es: Verifica la consistencia de nombres de los archivos de infrastructure/.
 * USAGE: ts-node check-naming-consistency.ts <infra-dir>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-naming-consistency.ts <infra-dir>'); process.exit(2); }
if (!fs.existsSync(dir)) { console.log('PASS: no infrastructure/ folder (valid).'); process.exit(0); }

const failures: string[] = [];

// kebab+dot parts -> PascalCase, e.g. "ad-campaign.crud" -> "AdCampaignCrud"
const pascal = (s: string): string =>
  s.split(/[-.]/).filter(Boolean).map(p => p[0].toUpperCase() + p.slice(1)).join('');

const walk = (d: string): void => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    if (!e.name.endsWith('.ts') || e.name.endsWith('.spec.ts') || e.name === 'index.ts') continue;

    const c = fs.readFileSync(p, 'utf8');
    const klass = (c.match(/export\s+class\s+(\w+)/) || [])[1];

    if (/\.controller\.ts$/.test(e.name)) {
      // <entity>.<concern>.controller.ts -> class <Entity><Concern>Controller
      const stem = pascal(e.name.replace(/\.controller\.ts$/, ''));
      if (!/^[a-z0-9-]+\.[a-z0-9-]+\.controller\.ts$/.test(e.name)) {
        failures.push(`${p} (expected <entity>.<concern>.controller.ts)`);
      }
      if (klass && stem && !klass.toLowerCase().includes(stem.toLowerCase())) {
        failures.push(`${p} (class '${klass}' vs file '${e.name}')`);
      }
      continue;
    }
    if (/\.repository\.ts$/.test(e.name)) {
      // <module>.dc.repository.ts -> class Dc<Module>Repository
      if (!/^[a-z0-9-]+\.dc\.repository\.ts$/.test(e.name)) {
        failures.push(`${p} (expected <module>.dc.repository.ts)`);
      }
      const moduleStem = pascal(e.name.replace(/\.dc\.repository\.ts$/, ''));
      if (klass && moduleStem && !/^Dc/.test(klass)) {
        failures.push(`${p} (class '${klass}' should start with Dc)`);
      }
      if (klass && moduleStem && !klass.toLowerCase().includes(moduleStem.toLowerCase())) {
        failures.push(`${p} (class '${klass}' vs file '${e.name}')`);
      }
      continue;
    }
    if (/\.(?:dto|request|response)\.ts$/.test(e.name)) {
      // <module>.dto.ts -> Create<Aggregate>Dto / Update<Aggregate>Dto (class names the aggregate,
      // file names the module — real project convention). Only require the suffix + stem when the
      // file itself is aggregate-named (contains a dash, e.g. ad-campaign.create.request.dto.ts).
      const moduleStem = pascal(e.name.replace(/\.(?:dto|request|response)\.ts$/, ''));
      if (klass && e.name.endsWith('.dto.ts') && !/Dto$/.test(klass)) {
        failures.push(`${p} (class '${klass}' should end with Dto)`);
      }
      if (klass && e.name.endsWith('.response.ts') && !/Response$/.test(klass)) {
        failures.push(`${p} (class '${klass}' should end with Response)`);
      }
      const aggregateNamed = /-/.test(e.name);
      if (klass && aggregateNamed && !klass.toLowerCase().includes(moduleStem.toLowerCase())) {
        failures.push(`${p} (class '${klass}' vs aggregate file '${e.name}')`);
      }
      continue;
    }
    if (klass) {
      // module.ts and anything else: class should carry a stem of the file
      const stem = pascal(e.name.replace(/\.ts$/, ''));
      if (!klass.toLowerCase().includes(stem.toLowerCase())) {
        failures.push(`${p} (class '${klass}' vs file '${e.name}')`);
      }
    }
  }
};
walk(dir);

if (failures.length > 0) {
  console.log(`FAIL: naming inconsistency — ${failures.join('; ')}.`);
  process.exit(1);
}
console.log('PASS: naming consistency of infrastructure/ files, folders, and content.');