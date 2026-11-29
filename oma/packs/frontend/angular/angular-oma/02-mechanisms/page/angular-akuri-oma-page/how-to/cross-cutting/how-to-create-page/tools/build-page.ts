#!/usr/bin/env ts-node
/**
 * Builder: build-page (local how-to-create-page)
 * en: Deterministic builder. Scaffolds a page whose anatomy MATCHES its declared level.
 *     The level decides what exists — nothing is created that the page did not declare:
 *       view VL1 → one file, NO sections/, NO integrators/
 *       view VL2 → sections/
 *       view VL3 → integrators/
 *       function FL0 → NO business/
 *       function FL1..4 → business/{contracts,state,data,models}
 *     Level resolution: --view/--function > the page's own @akuri-page block > VL1/FL1.
 *     Emits the canonical spine `page → area(name=body) [→ section|integrator]` using
 *     ds-container kind= (the attribute the gates audit), and ThemeService.pageMetadata.set(...).
 *     Templates are INLINE: no .page.html / .section.html.
 * es: Builder determinista. El nivel declarado decide la anatomía; no se crea nada que la
 *     página no haya declarado. Resolución: flags > bloque @akuri-page > VL1/FL1.
 * USAGE: ts-node build-page.ts --root <abs> --page <name> [--view VL1..VL4] [--function FL0..FL4] [--action create|audit|fix]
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
  console.error('USAGE: build-page.ts --root <abs> --page <name> [--view VL1..VL4] [--function FL0..FL4] [--action create|audit|fix]');
  process.exit(1);
}

const pageDir = path.join(root, pageName);
const stem = kebabToPascal(pageName);

// ── level resolution: explicit flag > the page's own declaration > simple default ─────────
const readDeclaredLevel = (): { view?: string; fn?: string } => {
  const file = path.join(pageDir, `${pageName}.page.ts`);
  if (!fs.existsSync(file)) return {};
  const block = fs.readFileSync(file, 'utf8').match(/\/\*\*([\s\S]*?)\*\//);
  if (!block || !block[1].includes('@akuri-page')) return {};
  const view = block[1].match(/\bview\s*:\s*(VL[1-4])/i)?.[1];
  const fn = block[1].match(/\bfunction\s*:\s*(FL[0-4])/i)?.[1];
  return { view: view?.toUpperCase(), fn: fn?.toUpperCase() };
};

const declared = readDeclaredLevel();
const viewArg = (arg(process.argv.slice(2), 'view') ?? declared.view ?? 'VL1').toUpperCase();
const fnArg = (arg(process.argv.slice(2), 'function') ?? declared.fn ?? 'FL1').toUpperCase();

if (!/^VL[1-4]$/.test(viewArg) || !/^FL[0-4]$/.test(fnArg)) {
  console.error(`FAIL: invalid level view=${viewArg} function=${fnArg} (expected VL1..VL4 / FL0..FL4)`);
  process.exit(1);
}

const viewLevel = Number(viewArg.slice(2));
const fnLevel = Number(fnArg.slice(2));

const hasBusiness = fnLevel >= 1;
const hasSections = viewLevel >= 2;
const hasIntegrators = viewLevel >= 3;

// The canonical spine this page must declare and build.
const spine = hasIntegrators
  ? 'page → area(body) → integrator → section'
  : hasSections
    ? 'page → area(body) → section'
    : 'page → area(body)';

// 1) directory scaffold — ONLY what the level requires
const dirs: string[] = ['docs/info', 'docs/audits', 'docs/originals', 'i18n'];
if (hasBusiness) dirs.push('business/contracts', 'business/state', 'business/data', 'business/models');
if (hasSections) dirs.push('sections');
if (hasIntegrators) dirs.push('integrators');
let ok = true;
dirs.forEach(d => { ok = applyDir(action, path.join(pageDir, d)) && ok; });

// 2) orchestrator — SELF-CONTAINED (inline template, no .page.html)
const componentImports: string[] = [];
const imports: string[] = [
  `import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';`,
  `import { ThemeService } from '@shared';`,
];
if (hasBusiness) imports.push(`import { ${stem}StateService } from './business/state/${pageName}.state.service';`);
if (hasSections) { componentImports.push(`${stem}RootSection`); imports.push(`import { ${stem}RootSection } from './sections';`); }
if (hasIntegrators) { componentImports.push(`${stem}UniversalIntegrator`); imports.push(`import { ${stem}UniversalIntegrator } from './integrators/${pageName}.universal.integrator';`); }

const bodyInner = hasIntegrators
  ? `<div ${pageName}-universal-integrator></div>`
  : hasSections
    ? `<${pageName}-root></${pageName}-root>`
    : `<h1>${stem}</h1>`;

const providers = hasBusiness ? `  providers: [${stem}StateService],` : '  providers: [],';
const importsLine = componentImports.length ? `  imports: [${componentImports.join(', ')}],` : '  imports: [],';
const dependencies = [
  hasBusiness ? `${pageName}.state.service` : null,
  hasSections ? `${pageName}-root.section` : null,
  hasIntegrators ? `${pageName}.universal.integrator` : null,
].filter(Boolean) as string[];

const pageContent = [
  jdoc([
    'Page: ' + pageName + '.page.ts (orchestrator)',
    `en: Standalone, OnPush page. Declared level ${viewArg}/${fnArg}; spine ${spine}.`,
    '    Template INLINE — no .page.html.',
    'es: Página standalone OnPush, nivel declarado ' + viewArg + '/' + fnArg + '.',
  ]),
  `/**`,
  ` * @akuri-page`,
  ` * page: ${pageName}`,
  ` * route: /main/${pageName}`,
  ` * view: ${viewArg}`,
  ` * function: ${fnArg}`,
  ` * spine: ${spine}`,
  ` */`,
  ...imports,
  ``,
  `@Component({`,
  `  standalone: true,`,
  `  selector: 'app-${pageName}',`,
  `  host: { class: 'flex flex-col flex-1 min-h-0 w-full' },`,
  providers,
  importsLine,
  `  changeDetection: ChangeDetectionStrategy.OnPush,`,
  `  template: \`<ds-container kind="page"><ds-container kind="area" name="body">${bodyInner}</ds-container></ds-container>\`,`,
  `})`,
  `export class ${stem}Page implements OnInit {`,
  `  private readonly theme = inject(ThemeService);`,
  ``,
  `  ngOnInit(): void {`,
  `    this.theme.pageMetadata.set({`,
  `      page: '${pageName}',`,
  `      route: '/main/${pageName}',`,
  `      layout: '<layout>',`,
  `      dsStructure: { sections: ${hasSections ? `['root']` : `[]`} },`,
  `      dependencies: { services: [${dependencies.filter(d => d.endsWith('.service')).map(d => `'${d}'`).join(', ')}], components: [${dependencies.filter(d => !d.endsWith('.service')).map(d => `'${d}'`).join(', ')}] },`,
  `    });`,
  `  }`,
  `}`,
  ``,
].join('\n');
ok = applyArtifact(action, path.join(pageDir, `${pageName}.page.ts`), pageContent) && ok;

// 3) universal integrator — only VL3+
if (hasIntegrators) {
  const integratorTpl = [
    `  <ds-row>`,
    `    <ds-form>`,
    `      <ds-form-field>`,
    `        <ds-input aria-label="title"></ds-input>`,
    `      </ds-form-field>`,
    `      <ds-form-actions>`,
    `        <ds-button type="submit">Submit</ds-button>`,
    `      </ds-form-actions>`,
    `    </ds-form>`,
    `  </ds-row>`,
    `  <ds-error-banner></ds-error-banner>`,
  ].join('\n');

  const integratorContent = [
    jdoc([
      'Integrator: ' + pageName + '.universal.integrator.ts',
      'en: Single universal integrator (VL3+). Exposes ONLY @Input/@Output (no business injection).',
      'es: Integrador universal único (VL3+), solo @Input/@Output.',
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
}

// 4) business — only FL1+
if (hasBusiness) {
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

  const contractContent = [
    jdoc([
      'State contract: ' + pageName + '.state.contract.ts',
      'en: The seam between page logic and the visual layer. Read-only surface.',
      'es: Costura entre la lógica de página y la capa visual. Superficie de solo lectura.',
    ]),
    `import type { Signal } from '@angular/core';`,
    `import type { ${stem}Model } from '../models/${pageName}.model';`,
    ``,
    `export interface ${stem}StateContract {`,
    `  readonly isLoading: Signal<boolean>;`,
    `  readonly error: Signal<string | null>;`,
    `  readonly data: Signal<${stem}Model | null>;`,
    `  reload: () => void;`,
    `}`,
    ``,
  ].join('\n');
  ok = applyArtifact(action, path.join(pageDir, 'business', 'contracts', `${pageName}.state.contract.ts`), contractContent) && ok;

  const stateContent = [
    jdoc([
      'State: ' + pageName + '.state.service.ts',
      'en: Reactive signals surface behind the state contract (FU-P).',
      'es: Superficie reactiva detrás del contrato de estado.',
    ]),
    `import { Injectable, signal } from '@angular/core';`,
    `import type { ${stem}StateContract } from '../contracts/${pageName}.state.contract';`,
    `import type { ${stem}Model } from '../models/${pageName}.model';`,
    ``,
    `@Injectable({ providedIn: 'root' })`,
    `export class ${stem}StateService implements ${stem}StateContract {`,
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

  const dataContent = [
    jdoc([
      'Data: ' + pageName + '.data.service.ts',
      'en: Data access through the contract/repository, typed; no direct HTTP calls.',
      'es: Acceso por contrato/repositorio, tipado, sin llamadas HTTP directas.',
    ]),
    `import { Injectable } from '@angular/core';`,
    `import type { ${stem}Model } from '../models/${pageName}.model';`,
    ``,
    `@Injectable({ providedIn: 'root' })`,
    `export class ${stem}DataService {`,
    `  get${stem}(): Promise<${stem}Model | null> {`,
    `    return Promise.resolve(null);`,
    `  }`,
    `}`,
    ``,
  ].join('\n');
  ok = applyArtifact(action, path.join(pageDir, 'business', 'data', `${pageName}.data.service.ts`), dataContent) && ok;
}

// 5) sections — only VL2+/VL4
if (hasSections) {
  const sectionContent = [
    jdoc([
      'Section: ' + pageName + '-root.section.ts',
      'en: Named section, standalone. Content originates from the page section contract.',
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
}

// 6) i18n
const i18nContent = JSON.stringify({
  [pageName]: { title: stem, placeholder: `enter ${pageName}` },
}, null, 2) + '\n';
ok = applyArtifact(action, path.join(pageDir, 'i18n', `${pageName}.i18n.json`), i18nContent) && ok;

// 7) docs/ canonical page documentation
const docs: Record<string, string> = {
  'docs/info/01-purpose.md': `# Purpose — ${stem}\n\n> Page scaffolded. Replace with the page's real purpose.\n`,
  'docs/info/02-strategies.md': `# Strategies — ${stem}\n\n> Scaffold — level ${viewArg}/${fnArg}; spine ${spine}.\n`,
  'docs/info/03-capabilities.md': `# Capabilities — ${stem}\n\n> Scaffold — features this page exposes.\n`,
  'docs/info/04-coherence.md': `# Coherence — ${stem}\n\n> Scaffold — align with A3 artifacts.\n`,
  'docs/info/05-warnings.md': `# Warnings — ${stem}\n\n> Scaffold — approved exceptions.\n`,
  'docs/error-catalog.md': `# Error Catalog — ${stem}\n\n| Code | Class | Message |\n|---|---|---|\n`,
  'docs/originals/README.md': `# Originals — ${stem}\n\n> Place the prototype/wireframe (usually HTML) reference here.\n`,
};
for (const [rel, content] of Object.entries(docs)) {
  ok = applyArtifact(action, path.join(pageDir, rel), content) && ok;
}

console.log(`\nPage '${pageName}' scaffolded under ${pageDir} — ${viewArg}/${fnArg} — spine ${spine} — SELF-CONTAINED (inline templates).`);
finish(ok);
