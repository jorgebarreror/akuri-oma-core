#!/usr/bin/env ts-node
/**
 * Builder: build-html-page
 * en: Deterministic builder. Turns an input HTML/CSS/JS page into a canonical Akuri-OMA
 *     Angular page under <moduleRoot>/pages/<page>/:
 *       <page>.page.ts (orchestrator) + integrators/ + sections/ + business/{state,data,models}
 *       + i18n/ + docs/{info,proposal,originals,audits}
 *     The generated page uses the design system (ds-container chain + ds-* catalogue) and
 *     exposes LOCAL mock data switchable to the api-sdk in business/data.
 * es: Builder determinista: HTML/CSS/JS → página Angular Akuri-OMA canónica.
 * USAGE: ts-node build-html-page.ts --html <path> --module-root <abs> --design-system <abs>
 *          --api-sdk <abs> --page <kebab> [--layout=main-layout] [--route=...]
 *          [--action=create|audit|fix]
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';
import { applyArtifact, applyDir, arg, ensureDir, finish, jdoc, kebabToCamel, kebabToPascal, kebabToUpperSnake, json, toolAction } from '../../../lib/tsgen';
import { buildPlan, renderProposal, readHtmlInput, slug, unescapeAttr } from '../../../lib/analyze';
import { IntegrationPlan, PlanSection } from '../../../../tools/lib/common';

const argv = process.argv.slice(2);
const action = toolAction(argv);
const html = arg(argv, 'html');
const moduleRoot = arg(argv, 'module-root');
const designSystem = arg(argv, 'design-system');
const apiSdk = arg(argv, 'api-sdk');
const page = arg(argv, 'page');
const layout = arg(argv, 'layout') || 'main-layout';
const routeArg = arg(argv, 'route');
/** ds-container kind of the body container. The gate contract uses 'container'; the real
 *  A3 design system uses 'area' (DsContainerKind). Override per project with --container-kind. */
const containerKind = arg(argv, 'container-kind') || 'container';

if (!html || !moduleRoot || !designSystem || !apiSdk || !page) {
  console.error('USAGE: build-html-page.ts --html <path> --module-root <abs> --design-system <abs> --api-sdk <abs> --page <kebab> [--layout=main-layout] [--route=...] [--action=create|audit|fix]');
  process.exit(1);
}

const pageDir = path.join(moduleRoot, 'pages', page);
const stem = kebabToPascal(page);
const key = kebabToUpperSnake(page);

// ---------------------------------------------------------------------------
// Plan
// ---------------------------------------------------------------------------
const plan: IntegrationPlan = buildPlan({ inputPath: html, moduleRoot, designSystem, apiSdk, page, layout, route: routeArg });

const dirs = [
  'business/state', 'business/data', 'business/models',
  'sections', 'integrators', 'i18n',
  'docs/info', 'docs/proposal', 'docs/originals', 'docs/audits',
];
let ok = true;
dirs.forEach(d => { ok = applyDir(action, path.join(pageDir, d)) && ok; });

// ---------------------------------------------------------------------------
// plan + proposal + originals (the PROPOSAL deliverable)
// ---------------------------------------------------------------------------
ok = applyArtifact(action, path.join(pageDir, 'docs', 'proposal', 'integration.plan.json'), json(plan)) && ok;
ok = applyArtifact(action, path.join(pageDir, 'docs', 'proposal', 'proposal.md'), renderProposal(plan)) && ok;

const input = readHtmlInput(html);
ok = applyArtifact(action, path.join(pageDir, 'docs', 'originals', 'index.html.txt'), input.html || '<!-- empty input -->\n') && ok;
if (input.css) ok = applyArtifact(action, path.join(pageDir, 'docs', 'originals', 'styles.css.txt'), input.css) && ok;
if (input.js) ok = applyArtifact(action, path.join(pageDir, 'docs', 'originals', 'app.js.txt'), input.js) && ok;
ok = applyArtifact(action, path.join(pageDir, 'docs', 'originals', 'README.md'),
  `# Originals — ${stem}\n\n> Entrada HTML/CSS/JS original (extensiones \`.txt\` para no ser auditadas por el gate de diseño).\n> Fuente: \`${plan.inputs.html}\`\n`) && ok;

// ---------------------------------------------------------------------------
// orchestrator
// ---------------------------------------------------------------------------
const subSections = plan.sections.map(s => s.id);
const pageContent = [
  jdoc([
    `Page: ${page}.page.ts (orchestrator)`,
    'en: Standalone, OnPush page. Owns providers (state + data), auto-declares its design',
    '    via pageMetadata and renders ONLY the universal integrator. Template inline.',
    'es: Página standalone OnPush; provee state/data, declara diseño y renderiza el integrator.',
  ]),
  `import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';`,
  `import { ThemeService } from '@shared/design';`,
  `import { ${stem}UniversalIntegrator } from './integrators';`,
  `import { ${stem}DataService } from './business/data/${page}.data.service';`,
  `import { ${stem}StateService } from './business/state/${page}.state.service';`,
  ``,
  `@Component({`,
  `  standalone: true,`,
  `  selector: 'app-${page}',`,
  `  imports: [${stem}UniversalIntegrator],`,
  `  providers: [${stem}DataService, ${stem}StateService],`,
  `  changeDetection: ChangeDetectionStrategy.OnPush,`,
  `  template: \`<div ${page}-universal-integrator></div>\`,`,
  `  host: { class: 'flex flex-col flex-1 min-h-0 w-full' },`,
  `})`,
  `export class ${stem}Page implements OnInit {`,
  `  private readonly state = inject(${stem}StateService);`,
  `  private readonly theme = inject(ThemeService);`,
  ``,
  `  ngOnInit(): void {`,
  `    this.state.load();`,
  `    this.theme.pageMetadata.set({`,
  `      page: '${page}',`,
  `      route: '${plan.page.route}',`,
  `      layout: '${layout}',`,
  `      subSections: [${subSections.map(s => `'${s}'`).join(', ')}],`,
  `      dataModels: [${plan.models.map(m => `'${m.name}'`).join(', ')}],`,
  `      dsStructure: { sections: [${subSections.map(s => `'${s}'`).join(', ')}] },`,
  `      dependencies: { services: ['${stem}DataService', '${stem}StateService'], components: [${subSections.map(s => `'${stem}${kebabToPascal(s)}Section'`).join(', ')}] },`,
  `    });`,
  `  }`,
  `}`,
  ``,
].join('\n');
ok = applyArtifact(action, path.join(pageDir, `${page}.page.ts`), pageContent) && ok;

// ---------------------------------------------------------------------------
// integrator — owns the FULL ds-container chain page→container→row→section
// ---------------------------------------------------------------------------
const integratorTpl = [
  `  <ds-container kind="page">`,
  `    <ds-container kind="${containerKind}" name="body">`,
  `      <ds-container kind="row">`,
  ...plan.sections.map(s => [
    `        <ds-container kind="section" name="${s.id}">`,
    `          <div app-${page}-${s.id}-section></div>`,
    `        </ds-container>`,
  ].join('\n')),
  `      </ds-container>`,
  `    </ds-container>`,
  `  </ds-container>`,
].join('\n');

const sectionClasses = plan.sections.map(s => `${stem}${kebabToPascal(s.id)}Section`);
const integratorContent = [
  jdoc([
    `Integrator: ${page}.universal.integrator.ts`,
    'en: Single universal integrator — the composition root. Owns the canonical',
    '    ds-container(kind=page)→(container)→(row)→(section) chain and places the dumb',
    '    sibling sections. Exposes no business injection.',
    'es: Integrador universal único; dueño de la cadena ds-container y de las secciones.',
  ]),
  `import { ChangeDetectionStrategy, Component } from '@angular/core';`,
  `import { DsContainerComponent } from '@shared/design';`,
  `import { ${sectionClasses.join(', ')} } from '../sections';`,
  ``,
  `@Component({`,
  `  standalone: true,`,
  `  selector: '[${page}-universal-integrator]',`,
  `  imports: [DsContainerComponent, ${sectionClasses.join(', ')}],`,
  `  changeDetection: ChangeDetectionStrategy.OnPush,`,
  `  host: { class: 'flex flex-col h-full w-full' },`,
  `  template: \``,
  integratorTpl,
  `\`,`,
  `})`,
  `export class ${stem}UniversalIntegrator {}`,
  ``,
].join('\n');
ok = applyArtifact(action, path.join(pageDir, 'integrators', `${page}.universal.integrator.ts`), integratorContent) && ok;
ok = applyArtifact(action, path.join(pageDir, 'integrators', 'index.ts'), `export * from './${page}.universal.integrator';\n`) && ok;

// ---------------------------------------------------------------------------
// sections — content-only dumb siblings (no ds-container; the integrator owns the slot)
// ---------------------------------------------------------------------------
function sectionContent(s: PlanSection): string {
  const cls = `${stem}${kebabToPascal(s.id)}Section`;
  const k = `${key}.${kebabToUpperSnake(s.id)}`;
  const dsImports = new Set<string>();   // from '@shared/design'
  const uxImports = new Set<string>();   // from '@shared/ux' (adopted ds-* live here)
  const tpl: string[] = [];
  tpl.push(`    <h2 class="text-lg font-semibold text-gray-900 dark:text-gray-100">{{ '${k}_TITLE' | transloco }}</h2>`);
  if (s.texts.length) tpl.push(`    <p class="text-sm text-gray-600 dark:text-gray-300">{{ '${k}_BODY' | transloco }}</p>`);

  const columns = s.table ? s.table.headers.map(h => ({ key: slug(h), label: unescapeAttr(h) })) : [];

  if (s.items.length) {
    uxImports.add('DsErrorBannerComponent');
    tpl.push(`    @if (state.isLoading()) { <p class="text-sm text-gray-500">{{ '${key}.LOADING' | transloco }}</p> }`);
    tpl.push(`    @if (state.error()) { <ds-error-banner>{{ state.error() }}</ds-error-banner> }`);
    if (s.table) {
      dsImports.add('DsTableComponent');
      tpl.push(`    <ds-table [columns]="columns" [rows]="state.items()"></ds-table>`);
    } else {
      dsImports.add('DsSurfaceComponent');
      tpl.push(`    <ul class="flex flex-col gap-2">`);
      tpl.push(`      @for (item of state.items(); track item.id) {`);
      tpl.push(`        <li><ds-surface>{{ item.label || item.id }}</ds-surface></li>`);
      tpl.push(`      }`);
      tpl.push(`    </ul>`);
    }
  }
  if (s.actions.length) {
    dsImports.add('DsButtonComponent');
    dsImports.add('DsIconComponent');
    tpl.push(`    <div class="flex flex-wrap gap-3">`);
    tpl.push(`      <ds-button variant="primary">`);
    tpl.push(`        <ds-icon name="arrow-right" size="sm"/>`);
    tpl.push(`        {{ '${k}_ACTION' | transloco }}`);
    tpl.push(`      </ds-button>`);
    tpl.push(`    </div>`);
  }
  for (const f of s.fields) {
    dsImports.add('DsFormFieldComponent');
    dsImports.add('DsFormInputComponent');
    tpl.push(`    <ds-form-field label="${unescapeAttr(f.name)}">`);
    tpl.push(`      <ds-form-input name="${f.name}" type="${f.type === 'number' ? 'number' : 'text'}"></ds-form-input>`);
    tpl.push(`    </ds-form-field>`);
  }

  const allImports = ['TranslocoPipe', ...[...dsImports, ...uxImports].sort()];
  const lines: (string | undefined)[] = [
    jdoc([
      `Section: ${page}-${s.id}.section.ts`,
      'en: Dumb sibling section. Reads the page-scoped state (no own loads) and renders',
      '    the design-system components mapped from the input HTML. Template inline.',
      'es: Sección tonta; lee el state de la página y renderiza los componentes DS mapeados.',
    ]),
    `import { ChangeDetectionStrategy, Component, inject } from '@angular/core';`,
    `import { TranslocoPipe } from '@jsverse/transloco';`,
    dsImports.size ? `import { ${[...dsImports].sort().join(', ')} } from '@shared/design';` : undefined,
    uxImports.size ? `import { ${[...uxImports].sort().join(', ')} } from '@shared/ux';` : undefined,
    `import { ${stem}StateService } from '../business/state/${page}.state.service';`,
    ``,
    `@Component({`,
    `  standalone: true,`,
    `  selector: '[app-${page}-${s.id}-section]',`,
    `  imports: [${allImports.join(', ')}],`,
    `  changeDetection: ChangeDetectionStrategy.OnPush,`,
    `  host: { class: 'block w-full' },`,
    `  template: \``,
    tpl.join('\n'),
    `\`,`,
    `})`,
    `export class ${cls} {`,
    `  protected readonly state = inject(${stem}StateService);`,
    columns.length ? `  protected readonly columns = [${columns.map(c => `{ key: '${c.key}', label: '${c.label}' }`).join(', ')}];` : undefined,
    `}`,
    ``,
  ];
  return lines.filter((l): l is string => typeof l === 'string').join('\n');
}

const sectionBases: string[] = [];
for (const s of plan.sections) {
  const base = `${page}-${s.id}.section`;
  sectionBases.push(base);
  ok = applyArtifact(action, path.join(pageDir, 'sections', `${base}.ts`), sectionContent(s)) && ok;
}
ok = applyArtifact(action, path.join(pageDir, 'sections', 'index.ts'), sectionBases.map(b => `export * from './${b}';`).join('\n') + '\n') && ok;

// ---------------------------------------------------------------------------
// business — models, data (mock ⇄ api-sdk), state
// ---------------------------------------------------------------------------
const itemFields = plan.models[0]?.fields ?? [{ name: 'id', type: 'string' }, { name: 'label', type: 'string' }];
const modelContent = [
  jdoc([
    `Model: ${page}.model.ts`,
    'en: Typed page models (business/models). No `any`.',
    'es: Modelos tipados de la página.',
  ]),
  `export interface ${stem}Item {`,
  ...itemFields.map(f => `  ${f.name}${f.name === 'id' ? '' : '?'}: ${f.type};`),
  `}`,
  ``,
  `export interface ${stem}Model {`,
  `  title: string;`,
  `  items: ${stem}Item[];`,
  `}`,
  ``,
].join('\n');
ok = applyArtifact(action, path.join(pageDir, 'business', 'models', `${page}.model.ts`), modelContent) && ok;

const mockItems = plan.sections.flatMap(s => s.items).slice(0, 8);
const mockJson = JSON.stringify(mockItems, null, 2).split('\n').map(l => '  ' + l).join('\n').replace(/^  /, '');
const dataContent = [
  jdoc([
    `Data: ${page}.data.service.ts`,
    'en: Data access. LOCAL mock data by default (fictional view). To hit the real backend,',
    '    wire the api-sdk endpoint below and set useMock=false — no raw HttpClient, the',
    '    module gateway / api-sdk is the single backend contact.',
    'es: Acceso a datos. Mock local por defecto (vista ficticia). Para backend real, cablear',
    '    el endpoint del api-sdk y poner useMock=false.',
  ]),
  `import { Injectable } from '@angular/core';`,
  `import { ${stem}Model } from '../models/${page}.model';`,
  ``,
  `const MOCK_${key}: ${stem}Model = {`,
  `  title: ${JSON.stringify(plan.source.title || page)},`,
  `  items: ${mockJson},`,
  `};`,
  ``,
  `@Injectable()`,
  `export class ${stem}DataService {`,
  `  /** true = local mock view; false = real backend through the api-sdk. */`,
  `  readonly useMock = true;`,
  ``,
  `  async get${stem}(): Promise<${stem}Model> {`,
  `    if (this.useMock) {`,
  `      return Promise.resolve(MOCK_${key});`,
  `    }`,
  `    // TODO(api-sdk): inject the module gateway / api-sdk endpoint here and map its`,
  `    // DTO to ${stem}Model. Target contract: docs/proposal/integration.plan.json.`,
  `    throw new Error('${page}: api-sdk endpoint not wired yet (see business/data).');`,
  `  }`,
  `}`,
  ``,
].join('\n');
ok = applyArtifact(action, path.join(pageDir, 'business', 'data', `${page}.data.service.ts`), dataContent) && ok;

const stateContent = [
  jdoc([
    `State: ${page}.state.service.ts`,
    'en: Reactive signals surface (FU-P): isLoading/error/isEmpty/data + items computed.',
    'es: Superficie reactiva isLoading/error/isEmpty/data.',
  ]),
  `import { Injectable, computed, inject, signal } from '@angular/core';`,
  `import { ${stem}DataService } from '../data/${page}.data.service';`,
  `import { ${stem}Item, ${stem}Model } from '../models/${page}.model';`,
  ``,
  `@Injectable()`,
  `export class ${stem}StateService {`,
  `  private readonly dataService = inject(${stem}DataService);`,
  ``,
  `  readonly isLoading = signal(false);`,
  `  readonly error = signal<string | null>(null);`,
  `  readonly isEmpty = signal(false);`,
  `  readonly data = signal<${stem}Model | null>(null);`,
  `  readonly items = computed<${stem}Item[]>(() => this.data()?.items ?? []);`,
  ``,
  `  load(): void {`,
  `    this.error.set(null);`,
  `    this.isLoading.set(true);`,
  `    this.dataService.get${stem}()`,
  `      .then((model: ${stem}Model) => {`,
  `        this.data.set(model);`,
  `        this.isEmpty.set(model.items.length === 0);`,
  `      })`,
  `      .catch((e: unknown) => this.error.set(e instanceof Error ? e.message : 'load failed'))`,
  `      .finally(() => this.isLoading.set(false));`,
  `  }`,
  `}`,
  ``,
].join('\n');
ok = applyArtifact(action, path.join(pageDir, 'business', 'state', `${page}.state.service.ts`), stateContent) && ok;

// ---------------------------------------------------------------------------
// i18n
// ---------------------------------------------------------------------------
const i18nEs: Record<string, string> = {};
const i18nEn: Record<string, string> = {};
for (const [k, v] of Object.entries(plan.i18n.es)) i18nEs[k] = v;
for (const [k, v] of Object.entries(plan.i18n.en)) i18nEn[k] = v;
i18nEs[`${key}.LOADING`] = 'Cargando…';
i18nEn[`${key}.LOADING`] = 'Loading…';
const nest = (flat: Record<string, string>): Record<string, unknown> => {
  const root: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(flat)) {
    const parts = k.split('.');
    let cur = root;
    parts.forEach((p, i) => {
      if (i === parts.length - 1) cur[p] = v;
      else cur = (cur[p] as Record<string, unknown>) ?? (cur[p] = {});
    });
  }
  return root;
};
ok = applyArtifact(action, path.join(pageDir, 'i18n', 'es.json'), json(nest(i18nEs))) && ok;
ok = applyArtifact(action, path.join(pageDir, 'i18n', 'en.json'), json(nest(i18nEn))) && ok;
const legacyI18n = path.join(pageDir, 'i18n', `${page}.i18n.json`);
if (action !== 'audit' && fs.existsSync(legacyI18n)) { fs.rmSync(legacyI18n); console.log(`REMOVED legacy: ${legacyI18n}`); }

// ---------------------------------------------------------------------------
// docs/info (HARD ENTRY — the spec-drift source) + error catalog
// ---------------------------------------------------------------------------
const sectionList = plan.sections.map(s => `- \`${s.id}\` — ${s.heading || s.name} (origen: \`<${s.tag}>\`)`).join('\n');
const docs: Record<string, string> = {
  'docs/info/01-purpose.md': `# Purpose — ${stem}\n\n> Página generada desde \`${path.basename(plan.inputs.html)}\`.\n\n${plan.source.title || stem}\n\nSecciones:\n${sectionList}\n`,
  'docs/info/02-strategies.md': `# Strategies — ${stem}\n\n- Arquitectura Akuri-OMA: orquestador → integrator → secciones → business/state.\n- Origen de la data: **mock local** en \`business/data\` conmutable a **api-sdk** (\`useMock=false\`).\n- Design system: \`${plan.inputs.designSystem}\` (cadena ds-container + catálogo ds-*).\n- api-sdk: \`${plan.inputs.apiSdk}\`.\n`,
  'docs/info/03-capabilities.md': `# Capabilities — ${stem}\n\nSecciones desplegadas:\n${sectionList}\n\nComponentes DS mapeados: ${plan.designSystem.components.join(', ') || '—'}.\n`,
  'docs/info/04-coherence.md': `# Coherence — ${stem}\n\n- \`pageMetadata.layout = ${layout}\`, \`route = ${plan.page.route}\`.\n- Secciones declaradas == construidas: ${plan.sections.map(s => s.id).join(', ')}.\n- Sin drift: cada sección listada arriba tiene su archivo \`${page}-<id>.section.ts\`.\n`,
  'docs/error-catalog.md': `# Error Catalog — ${stem}\n\n| Code | Class | Message |\n|---|---|---|\n| ${key}_LOAD_FAIL | WARNING | Fallo al cargar la data de la página. |\n`,
};
for (const [rel, content] of Object.entries(docs)) {
  ok = applyArtifact(action, path.join(pageDir, rel), content) && ok;
}

// ---------------------------------------------------------------------------
// routes wiring (module owns <module>.routes.ts; page referenced lazily)
// ---------------------------------------------------------------------------
const moduleName = path.basename(moduleRoot);
const routesFile = path.join(moduleRoot, `${moduleName}.routes.ts`);
const constName = `${stem}Page`;
const importLine = `const ${constName} = () => import('./pages/${page}/${page}.page').then((m) => m.${stem}Page);`;
const routeLine = `  { path: '${page}', loadComponent: ${constName} },`;
if (action === 'audit') {
  const c = fs.existsSync(routesFile) ? fs.readFileSync(routesFile, 'utf8') : '';
  ok = applyArtifact(action, routesFile, c.includes(`${page}/${page}.page`) ? c : importLine + '\n' + routeLine + '\n') && ok;
} else if (!fs.existsSync(routesFile)) {
  const routes = [
    `import { Routes } from '@angular/router';`,
    ``,
    importLine,
    ``,
    `export const ${kebabToCamel(moduleName)}Routes: Routes = [`,
    routeLine,
    `];`,
    ``,
  ].join('\n');
  ok = applyArtifact(action, routesFile, routes) && ok;
} else {
  let c = fs.readFileSync(routesFile, 'utf8');
  if (!c.includes(`${page}/${page}.page`)) {
    c = c.replace(/^(import[^\n]*\n)+/m, (m) => m + '\n' + importLine + '\n');
    if (/\]\s*;\s*$/.test(c)) c = c.replace(/\]\s*;\s*$/, routeLine + '\n];\n');
    else c += '\n' + routeLine + '\n';
    fs.writeFileSync(routesFile, c, 'utf8');
    console.log(`PATCHED routes: ${routesFile}`);
  } else {
    console.log(`SKIP (routes already wired): ${routesFile}`);
  }
}

console.log(`\nPágina OMA '${page}' generada en ${pageDir} desde ${plan.inputs.html}`);
console.log(`Propuesta: ${path.join(pageDir, 'docs', 'proposal', 'proposal.md')}`);
console.log(`Siguiente: gate con angular-akuri-oma-page (ÁREA A + ÁREA B) → tools/03-run-gate/run-html-to-page.ts`);
finish(ok);
