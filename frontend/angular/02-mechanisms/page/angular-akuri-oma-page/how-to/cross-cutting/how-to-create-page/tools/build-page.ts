#!/usr/bin/env ts-node
/**
 * Builder: build-page (local how-to-create-page)
 * en: Deterministic builder. Scaffolds the canonical PAGE — the minimal self-contained
 *     unit of a module — into a fresh folder <pageRoot>. Emits every artifact that the
 *     angular-akuri-oma-page checkers AUDIT so a fresh page passes ÁREA A (structure) and
 *     ÁREA B (design system) out of the box:
 *       <page>.page.ts            orchestrador self-contained (template INLINE, no .page.html)
 *       integrators/<page>.universal.integrator.ts
 *       business/state|data|models (check-state-business, check-functional-states)
 *       sections/                 (check-section-architecture, check-section-content-origin)
 *       i18n/                     (check-spec-drift)
 *       docs/ (info 01-05, error-catalog, audits, originals)
 *     Conventions: standalone OnPush; canonical flex host; ThemeService.pageMetadata.set(...);
 *     ds-container(role=page)→(role=body) chain; token-only styling var(--ds-*).
 *     NO .page.html / .section.html: every component carries its template inline.
 * es: Builder determinista. Scaffolding de una página canónica mínima (template inline).
 * USAGE: ts-node build-page.ts --root <abs> --page <name> [--action create|audit|fix]
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';
import {
  applyArtifact, applyDir, arg, finish, jdoc, kebabToPascal, toolAction,
} from '../../../lib/tsgen';

const action = toolAction(process.argv.slice(2));
const root = arg(process.argv.slice(2), 'root');
const pageName = arg(process.argv.slice(2), 'page');

if (!root || !pageName) {
  console.error('USAGE: build-page.ts --root <abs> --page <name> [--action create|audit|fix]');
  process.exit(1);
}

const pageDir = path.join(root, pageName);
const stem = kebabToPascal(pageName);

// 1) directory scaffold
const dirs = [
  'business/state', 'business/data', 'business/models',
  'sections', 'integrators', 'i18n',
  'docs/info', 'docs/audits', 'docs/originals',
];
let ok = true;
dirs.forEach(d => { ok = applyDir(action, path.join(pageDir, d)) && ok; });

// 2) orchestrator — SELF-CONTAINED (inline template, no .page.html)
const pageContent = [
  jdoc([
    'Page: ' + pageName + '.page.ts (orchestrator)',
    'en: Standalone, OnPush page. Owns the lifecycle, muxes business (state/data)',
    '    and sections. Host flex canónico; auto-declara diseño en pageMetadata.',
    '    Template INLINE — no .page.html.',
    'es: Página standalone OnPush. Orquesta estado/datos y secciones (template inline).',
  ]),
  `import { ChangeDetectionStrategy, Component, inject } from '@angular/core';`,
  `import { ThemeService } from '@shared';`,
  `import { ${stem}StateService } from './business/state/${pageName}.state.service';`,
  ``,
  `@Component({`,
  `  standalone: true,`,
  `  selector: 'app-${pageName}',`,
  `  host: { class: 'flex flex-col flex-1 min-h-0 w-full' },`,
  `  providers: [${stem}StateService],`,
  `  changeDetection: ChangeDetectionStrategy.OnPush,`,
  `  template: \`<ds-container role="page"><ds-container role="body"><h1>${stem}</h1></ds-container></ds-container>\`,`,
  `})`,
  `export class ${stem}Page {`,
  `  constructor() {}`,
  ``,
  `  ngOnInit(): void {`,
  `    inject(ThemeService).pageMetadata.set({ page: '${pageName}', route: '/main/${pageName}', layout: '<layout>', dsStructure: { sections: ['root'] }, dependencies: { services: [], components: [] } });`,
  `  }`,
  `}`,
  ``,
].join('\n');
ok = applyArtifact(action, path.join(pageDir, `${pageName}.page.ts`), pageContent) && ok;

// 3) universal integrator — inline template with the canonical ds-container chain
const integratorTpl = [
  `  <ds-container role="page">`,
  `    <ds-container role="body">`,
  `      <ds-row>`,
  `        <ds-form>`,
  `          <ds-form-field>`,
  `            <ds-input aria-label="title"></ds-input>`,
  `          </ds-form-field>`,
  `          <ds-form-actions>`,
  `            <ds-button type="submit">Submit</ds-button>`,
  `          </ds-form-actions>`,
  `        </ds-form>`,
  `      </ds-row>`,
  `      <ds-error-banner></ds-error-banner>`,
  `    </ds-container>`,
  `  </ds-container>`,
].join('\n');

const integratorContent = [
  jdoc([
    'Integrator: ' + pageName + '.universal.integrator.ts',
    'en: Single universal integrator. Exposes ONLY @Input/@Output (no business',
    '    injection). Renders the canonical ds-container(role=page)→(role=body) chain.',
    'es: Integrador universal único, solo @Input/@Output.',
  ]),
  `import { Component } from '@angular/core';`,
  ``,
  `@Component({`,
  `  standalone: true,`,
  `  selector: '[${pageName}-universal-integrator]',`,
  `  template: \``,
  integratorTpl,
  `\`,`,
  `  host: { class: 'flex flex-col h-full w-full' },`,
  `})`,
  `export class ${stem}UniversalIntegrator {}`,
  ``,
].join('\n');
ok = applyArtifact(action, path.join(pageDir, 'integrators', `${pageName}.universal.integrator.ts`), integratorContent) && ok;

// 4) business — state
const stateContent = [
  jdoc([
    'State: ' + pageName + '.state.service.ts',
    'en: Reactive signals surface: isLoading/error/data (FU-P).',
    'es: Superficie reactiva isLoading/error/data.',
  ]),
  `import { Injectable, signal } from '@angular/core';`,
  ``,
  `@Injectable({ providedIn: 'root' })`,
  `export class ${stem}StateService {`,
  `  readonly isLoading = signal(false);`,
  `  readonly error = signal<string | null>(null);`,
  `  readonly data = signal<${stem}Model | null>(null);`,
  ``,
  `  reload(): void {`,
  `    this.error.set(null);`,
  `    this.isLoading.set(true);`,
  `  }`,
  `}`,
  ``,
].join('\n');
ok = applyArtifact(action, path.join(pageDir, 'business', 'state', `${pageName}.state.service.ts`), stateContent) && ok;

// 5) business — data
const dataContent = [
  jdoc([
    'Data: ' + pageName + '.data.service.ts',
    'en: Access via repository/api-sdk, typed request/response, no raw HttpClient.',
    'es: Acceso por repositorio/sdk, tipado, sin HttpClient crudo.',
  ]),
  `import { Injectable } from '@angular/core';`,
  `import { ApiSdk } from '@shared/api-sdk';`,
  `import { ${stem}Model } from '../models/${pageName}.model';`,
  ``,
  `@Injectable({ providedIn: 'root' })`,
  `export class ${stem}DataService {`,
  `  constructor(private sdk: ApiSdk) {}`,
  ``,
  `  get${stem}(): Promise<${stem}Model> {`,
  `    return this.sdk.get('/${pageName}', {});`,
  `  }`,
  `}`,
  ``,
].join('\n');
ok = applyArtifact(action, path.join(pageDir, 'business', 'data', `${pageName}.data.service.ts`), dataContent) && ok;

// 6) business — model
const modelContent = [
  jdoc([
    'Model: ' + pageName + '.model.ts',
    'en: Typed data model of the page entity.',
    'es: Modelo de datos tipado de la entidad.',
  ]),
  `export interface ${stem}Model {`,
  `  id: string;`,
  `}`,
  ``,
].join('\n');
ok = applyArtifact(action, path.join(pageDir, 'business', 'models', `${pageName}.model.ts`), modelContent) && ok;

// 7) sections — one starter section (<page>-root.section.ts) SELF-CONTAINED + barrel
const sectionContent = [
  jdoc([
    'Section: ' + pageName + '-root.section.ts',
    'en: Named section, standalone. Content originates from the page/section contract.',
    '    Template INLINE — no .section.html.',
    'es: Sección con nombre, standalone (template inline).',
  ]),
  `import { Component } from '@angular/core';`,
  ``,
  `@Component({`,
  `  standalone: true,`,
  `  selector: '${pageName}-root',`,
  `  template: \`<ds-surface>${pageName}</ds-surface>\`,`,
  `})`,
  `export class ${stem}RootSection {}`,
  ``,
].join('\n');
ok = applyArtifact(action, path.join(pageDir, 'sections', `${pageName}-root.section.ts`), sectionContent) && ok;

const barrel = `${pageName}-root.section`;
ok = applyArtifact(action, path.join(pageDir, 'sections', 'index.ts'), `export * from './${barrel}';\n`) && ok;

// 8) i18n
const i18nContent = JSON.stringify({
  [pageName]: { title: stem, placeholder: `enter ${pageName}` },
}, null, 2) + '\n';
ok = applyArtifact(action, path.join(pageDir, 'i18n', `${pageName}.i18n.json`), i18nContent) && ok;

// 9) docs/ canonical page documentation
const docs: Record<string, string> = {
  'docs/info/01-purpose.md': `# Purpose — ${stem}\n\n> Page scaffolded. Replace with the page's real purpose.\n`,
  'docs/info/02-strategies.md': `# Strategies — ${stem}\n\n> Scaffold — page data/state access, sections order.\n`,
  'docs/info/03-capabilities.md': `# Capabilities — ${stem}\n\n> Scaffold — features this page exposes.\n`,
  'docs/info/04-coherence.md': `# Coherence — ${stem}\n\n> Scaffold — align with A3 artifacts.\n`,
  'docs/info/05-warnings.md': `# Warnings — ${stem}\n\n> Scaffold — approved exceptions.\n`,
  'docs/error-catalog.md': `# Error Catalog — ${stem}\n\n| Code | Class | Message |\n|---|---|---|\n`,
  'docs/originals/README.md': `# Originals — ${stem}\n\n> Place the prototype/wireframe (usually HTML) reference here.\n`,
};
for (const [rel, content] of Object.entries(docs)) {
  ok = applyArtifact(action, path.join(pageDir, rel), content) && ok;
}

console.log(`\nPágina canónica '${pageName}' scaffolded under ${pageDir} — SELF-CONTAINED (inline templates, no .page.html) — AUDIT con angular-akuri-oma-page (ÁREA A structure, ÁREA B design).`);
finish(ok);