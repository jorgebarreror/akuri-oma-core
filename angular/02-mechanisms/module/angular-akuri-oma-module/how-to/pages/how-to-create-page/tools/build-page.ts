#!/usr/bin/env ts-node
/**
 * Builder: build-page (local how-to-create-page)
 * en: Deterministic builder. Scaffolds the canonical page folder inside a
 *     module: self-contained <page>.page.ts orchestrator (INLINE template, no
 *     .page.html) + business/{state,data,models} + sections/ + integrators/ +
 *     i18n/ + docs/ (info 01-05, error-catalog, audits, originals). The deep
 *     anatomical audit of the page is DELEGATED to angular-akuri-oma-page.
 * es: Builder determinista. Scaffolding de la carpeta canónica de una página
 *     dentro de un módulo: componente autocontenido (template inline, sin
 *     .page.html) + docs de página. La auditoría anatómica profunda se delega
 *     a angular-akuri-oma-page.
 * USAGE: ts-node build-page.ts --page-dir <abs> --page <name> [--layout <layout>]
 *        [--route <full-route-without-domain>] [--action create|audit|fix]
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as path from 'path';
import {
  applyArtifact, applyDir, arg, finish, jdoc, kebabToPascal, toolAction,
} from '../../../lib/tsgen';

const action = toolAction(process.argv.slice(2));
const pageDir = arg(process.argv.slice(2), 'page-dir');
const pageName = arg(process.argv.slice(2), 'page');
const layout = arg(process.argv.slice(2), 'layout') || '<layout>';
const route = arg(process.argv.slice(2), 'route') || '/<layout>/<module>/<page>';

if (!pageDir || !pageName) {
  console.error('USAGE: build-page.ts --page-dir <abs> --page <name> [--layout <layout>] [--route <route>] [--action create|audit|fix]');
  process.exit(1);
}

const dirs = [
  'business/state',
  'business/data',
  'business/models',
  'sections',
  'integrators',
  'i18n',
  'docs/info',
  'docs/audits',
  'docs/originals',
];
let ok = true;
dirs.forEach(d => {
  ok = applyDir(action, path.join(pageDir, d)) && ok;
});

const pascal = kebabToPascal(pageName);
const pageContent = [
  jdoc([
    'Page: <page>.page.ts (orchestrator)',
    'en: SELF-CONTAINED standalone component (inline template — NO .page.html),',
    '    ChangeDetectionStrategy.OnPush. Owns the page lifecycle muxing business',
    '    (state/data) and sections. DEEP content audited by angular-akuri-oma-page.',
    'es: Componente standalone autocontenido (template inline, sin .page.html).',
  ]),
  `import { ChangeDetectionStrategy, Component, inject, OnDestroy, OnInit } from '@angular/core';`,
  `import { ThemeService } from '@shared';`,
  ``,
  `@Component({`,
  `  selector: 'app-${pageName}',`,
  `  standalone: true,`,
  `  changeDetection: ChangeDetectionStrategy.OnPush,`,
  `  host: { style: 'display: block; width: 100%; height: 100%;' },`,
  `  template: \`<h1>${pascal}</h1><p>Page scaffolded. Fill with content (deep audit → angular-akuri-oma-page).</p>\`,`,
  `})`,
  `export class ${pascal}Page implements OnInit, OnDestroy {`,
  `  constructor() {}`,
  ``,
  `  ngOnInit(): void {`,
  `    inject(ThemeService).pageMetadata.set({`,
  `      page: '${pageName}',`,
  `      route: '${route}',`,
  `      layout: '${layout}',`,
  `      dsStructure: { sections: [] },`,
  `      dependencies: { services: [], components: [] },`,
  `    });`,
  `  }`,
  ``,
  `  ngOnDestroy(): void {}`,
  `}`,
  ``,
].join('\n');

ok = applyArtifact(action, path.join(pageDir, `${pageName}.page.ts`), pageContent) && ok;

const pascalHuman = pascal.replace(/([a-z])([A-Z])/g, '$1 $2');
const docs: Record<string, string> = {
  'docs/info/01-purpose.md': `# Purpose — ${pascal}\n\n> Page scaffolded. Replace with the page's real purpose.\n`,
  'docs/info/02-strategies.md': `# Strategies — ${pascal}\n\n> Scaffold — page data/state access, sections order.\n`,
  'docs/info/03-capabilities.md': `# Capabilities — ${pascal}\n\n> Scaffold — features this page exposes.\n`,
  'docs/info/04-coherence.md': `# Coherence — ${pascal}\n\n> Scaffold — align with A3 artifacts.\n`,
  'docs/info/05-warnings.md': `# Warnings — ${pascal}\n\n> Scaffold — approved exceptions.\n`,
  'docs/error-catalog.md': `# Error Catalog — ${pascal}\n\n| Code | Class | Message |\n|---|---|---|\n`,
  'docs/originals/README.md': `# Originals — ${pascal}\n\n> Place the prototype/wireframe (usually HTML) reference here.\n`,
};
for (const [rel, content] of Object.entries(docs)) {
  ok = applyArtifact(action, path.join(pageDir, rel), content) && ok;
}

console.log('page scaffold: self-contained .page.ts (inline template) + docs/. Anatomy fill via angular-akuri-oma-page (ÅREA A: business, ÅREA B: sections/design).');
finish(ok);