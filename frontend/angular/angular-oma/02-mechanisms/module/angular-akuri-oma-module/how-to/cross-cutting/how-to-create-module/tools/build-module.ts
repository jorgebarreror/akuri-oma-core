#!/usr/bin/env ts-node
/**
 * Builder: build-module (local how-to-create-module)
 * en: Deterministic builder. Scaffolds the canonical tree of an Angular module:
 *     routes file slot + pages/ + shared/ + docs/ (info, audits) + README + the
 *     mandatory HOME page (self-contained component with canonical docs/).
 *     Idempotent, non-destructive. Registers the name on the reserved-words
 *     catalog when created (append-only). Routes file and other pages are
 *     produced by how-to-create-routes / angular-akuri-oma-page.
 * es: Builder determinista. Scaffolding del árbol canónico de un módulo:
 *     docs/, README, la página HOME obligatoria y carpetas base. Reserva el
 *     nombre en el catálogo (append-only) al crear.
 * USAGE: ts-node build-module.ts --module-dir <abs> --entity <kebab> --title <Human Title>
 *        [--action create|audit|fix]
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';
import { applyArtifact, applyDir, arg, finish, kebabToPascal, toolAction } from '../../../lib/tsgen';

const action = toolAction(process.argv.slice(2));
const moduleDir = arg(process.argv.slice(2), 'module-dir');
const entity = arg(process.argv.slice(2), 'entity');
const title = arg(process.argv.slice(2), 'title');
const layout = arg(process.argv.slice(2), 'layout') || '<layout>';
const layoutSegment = layout.endsWith('-layout') ? layout.slice(0, -'-layout'.length) : layout;

if (!moduleDir || !entity) {
  console.error('USAGE: build-module.ts --module-dir <abs> --entity <kebab> --title <Human Title> [--layout <layout>] [--action create|audit|fix]');
  process.exit(1);
}

const pascal = kebabToPascal(entity);
const human = title || pascal;

// Base folders.
const dirs = [
  'pages',
  'shared',
  'docs/info',
  'docs/audits',
];
let ok = true;
dirs.forEach(d => {
  ok = applyDir(action, path.join(moduleDir, d)) && ok;
});

// Canonical module docs (same skeleton as the NestJS backend mechanism).
const docs: Record<string, string> = {
  '01-purpose.md': `# Purpose — ${human}\n\n> Scaffold — replace with the module's real purpose. No filler allowed.\n\n- What business problem does this module solve?\n- Who consumes its capabilities?\n`,
  '02-strategies.md': `# Strategies — ${human}\n\n> Scaffold — replace with the real strategies/decisions.\n\n- Dominant paths and primary use-cases.\n`,
  '03-capabilities.md': `# Capabilities — ${human}\n\n> Scaffold — replace with the real capability list.\n\n- Capability 1\n- Capability 2\n`,
  '04-coherence.md': `# Coherence — ${human}\n\n> Scaffold — align docs with the A3 artifacts (no contradictions; see check-built-declared).\n`,
  '05-warnings.md': `# Warnings — ${human}\n\n> Scaffold — record approved exceptions (@akuri-exempt) here. One bullet per exception.\n`,
  'error-catalog.md': `# Error Catalog — ${human}\n\n> Scaffold — catalog every domain error.\n\n| Code | Class | Message |\n|---|---|---|\n`,
  'README.md': `# ${human}\n\nModules: ${pascal}. See docs/info/ and docs/error-catalog.md.\n`,
};
for (const [name, content] of Object.entries(docs)) {
  const sub = name === 'error-catalog.md' ? 'docs' : name === 'README.md' ? '' : 'docs/info';
  ok = applyArtifact(action, path.join(moduleDir, sub, name), content) && ok;
}

// Mandatory HOME page — self-contained component with its own canon docs/.
const pageDir = path.join(moduleDir, 'pages', `${entity}-home`);
const homeDirs = [
  'business/state', 'business/data', 'business/models',
  'sections', 'integrators', 'i18n',
  'docs/info', 'docs/audits', 'docs/originals',
];
homeDirs.forEach(d => {
  ok = applyDir(action, path.join(pageDir, d)) && ok;
});
const home = kebabToPascal(`${entity}-home`);
const homePage = [
  `import { ChangeDetectionStrategy, Component, inject } from '@angular/core';`,
  `import { ThemeService } from '@shared';`,
  ``,
  `@Component({`,
  `  selector: 'app-${entity}-home',`,
  `  standalone: true,`,
  `  changeDetection: ChangeDetectionStrategy.OnPush,`,
  `  host: { style: 'display: block; width: 100%; height: 100%;' },`,
  `  template: \`<h1>${home}</h1><p>Page scaffolded. Fill with content (deep audit → angular-akuri-oma-page).</p>\`,`,
  `})`,
  `export class ${home}Page {`,
  `  constructor() {`,
  `    inject(ThemeService).pageMetadata.set({`,
  `      page: '${entity}-home',`,
  `      route: '/${layoutSegment}/${entity}/home',`,
  `      layout: '${layout}',`,
  `      dsStructure: { sections: [] },`,
  `      dependencies: { services: [], components: [] },`,
  `    });`,
  `  }`,
  `}`,
  ``,
].join('\n');
ok = applyArtifact(action, path.join(pageDir, `${entity}-home.page.ts`), homePage) && ok;
const homeInfo: Record<string, string> = {
  '01-purpose.md': `# Purpose — ${home}\n\n> Home page of the ${human} module.\n`,
  '02-strategies.md': `# Strategies — ${home}\n\n> Scaffold — page strategies (data/state access, sections order).\n`,
  '03-capabilities.md': `# Capabilities — ${home}\n\n> Scaffold — features exposed by this page.\n`,
  '04-coherence.md': `# Coherence — ${home}\n\n> Scaffold — align with A3 artifacts.\n`,
  '05-warnings.md': `# Warnings — ${home}\n\n> Scaffold — approved exceptions.\n`,
  'error-catalog.md': `# Error Catalog — ${home}\n\n| Code | Class | Message |\n|---|---|---|\n`,
};
for (const [name, content] of Object.entries(homeInfo)) {
  const sub = name === 'error-catalog.md' ? 'docs' : 'docs/info';
  ok = applyArtifact(action, path.join(pageDir, sub, name), content) && ok;
}

// Reserve the module name (append-only, idempotent) on create.
if (action === 'create') {
  const catalogPath = path.join(__dirname, '..', '..', '..', '..', 'module-reserved-words.json');
  try {
    const existing = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
    const modules = existing.modules || [];
    if (!modules.includes(entity)) {
      modules.push(entity);
      modules.sort();
      existing.modules = modules;
      fs.writeFileSync(catalogPath, JSON.stringify(existing, null, 2) + '\n', 'utf8');
      console.log(`RESERVE: '${entity}' added to module-reserved-words.json.`);
    } else {
      console.log(`RESERVE: '${entity}' already reserved (idempotent).`);
    }
  } catch (e) {
    console.log(`WARN: could not update module-reserved-words.json: ${e}`);
  }
}

console.log(`MODULE SCAFFOLD: ${moduleDir} (+ home page ${entity}-home, docs complete)`);
console.log('Next: how-to-create-routes (routes file), then angular-akuri-oma-page per page/layout.');
finish(ok);