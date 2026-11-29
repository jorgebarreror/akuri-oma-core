#!/usr/bin/env ts-node
/**
 * Builder: build-html-page
 * en: Deterministic builder. Turns an input HTML/CSS/JS page into a canonical Akuri-OMA
 *     Angular page under <moduleRoot>/pages/<page>/:
 *       <page>.page.ts (orchestrator) + integrators/ + sections/ + business/{state,data,models}
 *       + i18n/ + docs/{info,proposal,originals,audits}
 *     The generated page uses the design system (ds-container chain + ds-* catalogue) and
 *     ships LOCAL mock data for the DESIGN layer.
 *     SCOPE: this tool runs FASE 2 of the protocol — it produces the DESIGN. The backend
 *     connection is FASE 4 (LOGIC layer, separate; --api-sdk is optional here and is only
 *     recorded for reference). FASE 3 is the manual design window: from then on run this
 *     builder with --action=audit only, never create/fix over hand edits.
 * es: Ejecuta la FASE 2 del protocolo — produce el DISEÑO. El backend es la FASE 4 (capa
 *     de LÓGICA, separada; --api-sdk es opcional y solo se registra como referencia).
 *     La FASE 3 es la ventana de ajustes manuales: a partir de ahí usar solo --action=audit.
 * USAGE: ts-node build-html-page.ts --html <path> --module-root <abs> --design-system <abs>
 *          --page <kebab> [--api-sdk <abs>] [--layout=main-layout] [--route=...]
 *          [--protocol=design-first|business-logic-first|existing-page] [--action=create|audit|fix]
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';
import { applyArtifact, applyDir, arg, ensureDir, finish, jdoc, kebabToCamel, kebabToPascal, kebabToUpperSnake, json, toolAction } from '../../../lib/tsgen';
import { buildPlan, renderAdl, renderProposal, readHtmlInput, slug, unescapeAttr } from '../../../lib/analyze';
import { extractMember, membersUsedIn, renderSlotHost, splitSource } from '../../../lib/source';
import { IntegrationPlan, PlanSection, PROTOCOL_PHASES, ProtocolRoute, SourceInventory } from '../../../../tools/lib/common';

const argv = process.argv.slice(2);
const action = toolAction(argv);
const html = arg(argv, 'html');
const moduleRoot = arg(argv, 'module-root');
const designSystem = arg(argv, 'design-system');
/** Optional, reference only: this tool builds the DESIGN; the LOGIC layer owns the backend. */
const apiSdk = arg(argv, 'api-sdk') || '';
const page = arg(argv, 'page');
const layout = arg(argv, 'layout') || 'main-layout';
const routeArg = arg(argv, 'route');
/** ds-container kind of the body container. The gate contract uses 'container'; the real
 *  A3 design system uses 'area' (DsContainerKind). Override per project with --container-kind. */
const containerKind = arg(argv, 'container-kind') || 'container';
const protocolArg = (arg(argv, 'protocol') || 'design-first') as ProtocolRoute;

if (!html || !moduleRoot || !designSystem || !page) {
  console.error('USAGE: build-html-page.ts --html <path> --module-root <abs> --design-system <abs> --page <kebab> [--api-sdk <abs>] [--layout=main-layout] [--route=...] [--protocol=design-first|business-logic-first|existing-page] [--action=create|audit|fix]');
  process.exit(1);
}
if (!(Object.keys(PROTOCOL_PHASES) as string[]).includes(protocolArg)) {
  console.error(`ERROR: --protocol inválido '${protocolArg}' (${Object.keys(PROTOCOL_PHASES).join('|')}).`);
  process.exit(1);
}

const pageDir = path.join(moduleRoot, 'pages', page);
const stem = kebabToPascal(page);
const key = kebabToUpperSnake(page);

// ---------------------------------------------------------------------------
// Plan
// ---------------------------------------------------------------------------
const plan: IntegrationPlan = buildPlan({ inputPath: html, moduleRoot, designSystem, apiSdk, page, layout, route: routeArg, protocol: protocolArg });
// The artifact now exists with proposed models + mock data ⇒ FASE 2.
plan.protocol.phase = 2;
console.log(`Protocolo: ${plan.protocol.route} · fase ${plan.protocol.phase}/${plan.protocol.phases.length} (${plan.protocol.phases[plan.protocol.phase - 1]})`);

// ---------------------------------------------------------------------------
// FASE 2 of `existing-page` = NORMALIZE the page in place. Source of truth:
//   docs/source/original.page.ts.txt + docs/source/sections/<id>.html (preserved markup).
//   • <page>.page.ts  — rebuilt from the ORIGINAL (template → integrator host, rest kept)
//   • sections/       — emitted VERBATIM from docs/source/sections (+ DS migration)
//   • business/ + i18n — PRESERVED: `create` never overwrites what already exists
// ---------------------------------------------------------------------------
const normalize = protocolArg === 'existing-page';
const sectionsSrcDir = path.join(path.dirname(path.resolve(html)), 'sections');
const snapshotFile = path.join(pageDir, 'docs', 'source', 'original.page.ts.txt'); // .ts.txt: never compiled by the app
const baseSourceFile = fs.existsSync(snapshotFile) ? snapshotFile : path.join(pageDir, `${page}.page.ts`);
const baseSource = normalize && fs.existsSync(baseSourceFile) ? fs.readFileSync(baseSourceFile, 'utf8') : '';
const inventory = normalize ? ((): SourceInventory | null => {
  const f = path.join(pageDir, 'docs', 'proposal', 'source.inventory.json');
  if (!fs.existsSync(f)) return null;
  try { return JSON.parse(fs.readFileSync(f, 'utf8')) as SourceInventory; } catch { return null; }
})() : null;
if (normalize && !inventory) { console.log(`WARN: sin docs/proposal/source.inventory.json; se emite sin inventario de elementos clave.`); }
if (normalize && !baseSource) { console.log(`FAIL: no se encontró la fuente original (${snapshotFile} ni ${page}.page.ts)`); }
/** business/ + i18n of an existing page are PRESERVED: `create` never overwrites them. */
const keep = normalize ? ('create' as const) : action;
const codeAction = normalize ? (action === 'audit' ? 'audit' : 'fix') : action;

// existing-page: the source page ALREADY owns a business layer (imports from `./business/…`).
// Scaffolding `business/<page>.*` and `i18n/` next to it would duplicate the layer and break
// every import, so those artifacts are PRESERVED wholesale instead of being generated.
const preserveBusiness = normalize && (inventory?.businessImports?.length ?? 0) > 0;
if (preserveBusiness) console.log(`PRESERVED: business/ de la fuente (${inventory!.businessImports.map(b => b.name).join(', ')}).`);

const dirs = [
  ...(preserveBusiness ? [] : ['business/state', 'business/data', 'business/models', 'i18n']),
  'sections', 'integrators',
  'docs/info', 'docs/proposal', 'docs/originals', 'docs/audits',
];
let ok = true;
dirs.forEach(d => { ok = applyDir(action, path.join(pageDir, d)) && ok; });

// ---------------------------------------------------------------------------
// plan + proposal + originals (the PROPOSAL deliverable)
// The proposal is DERIVED from the input: it always refreshes (fix) so it never goes
// stale (protocol phase, sections, i18n). Page CODE is the opposite — it is `create`,
// so the manual design fixes of FASE 3 survive re-runs. Only `audit` never writes.
// ---------------------------------------------------------------------------
const derived = action === 'audit' ? 'audit' : 'fix';
ok = applyArtifact(derived, path.join(pageDir, 'docs', 'proposal', 'integration.plan.json'), json(plan)) && ok;
ok = applyArtifact(derived, path.join(pageDir, 'docs', 'proposal', 'proposal.md'), renderProposal(plan)) && ok;
// renderer-agnostic sketches (LAYOUT + PAGE) — validated by akuri-adl
const adl = renderAdl(plan);
ok = applyArtifact(derived, path.join(pageDir, 'docs', 'proposal', 'layout.adl'), adl.layout) && ok;
ok = applyArtifact(derived, path.join(pageDir, 'docs', 'proposal', 'page.adl'), adl.page) && ok;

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
const generatedPage = [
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
/** Keeps selector, providers, host, lifecycle AND every class member the sections need. */
const normalizePage = (src: string): string | null => {
  const classAt = src.search(/\bexport\s+class\b/);
  if (classAt < 0) return null;
  let head = src.slice(0, classAt);
  const body = src.slice(classAt);
  const tplRe = /\btemplate:\s*(?:`(?:\\[\s\S]|[^`\\])*`|'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")/;
  if (!tplRe.test(head)) return null;
  const integratorImport = `import { ${stem}UniversalIntegrator } from './integrators';`;
  if (!head.includes(`from './integrators'`)) {
    const lines = head.split('\n');
    let last = -1;
    lines.forEach((l, i) => { if (/^import\s/.test(l)) last = i; });
    lines.splice(last + 1, 0, integratorImport);
    head = lines.join('\n');
  }
  head = head.replace(tplRe, `template: \`<div ${page}-universal-integrator></div>\``);
  if (/imports:\s*\[/.test(head)) head = head.replace(/imports:\s*\[/, `imports: [${stem}UniversalIntegrator, `);
  else head = head.replace(/(@Component\(\{)/, `$1\n  imports: [${stem}UniversalIntegrator],`);
  return head + body;
};
const pageContent = normalize
  ? (normalizePage(baseSource) ?? '')
  : generatedPage;
if (normalize && !pageContent) ok = false;
ok = applyArtifact(codeAction, path.join(pageDir, `${page}.page.ts`), pageContent) && ok;

// ---------------------------------------------------------------------------
// integrator — owns the FULL ds-container chain page→container→row→section
// ---------------------------------------------------------------------------
// LAYOUT (shell areas: header/aside/footer) + PAGE (body) — the two layers.
const layoutSections = plan.sections.filter(s => s.layer === 'layout');
const pageSections = plan.sections.filter(s => s.layer !== 'layout');
const byArea = (area: string) => layoutSections.filter(s => s.area === area);
const headerSecs = byArea('header');
const asideSecs = [...byArea('aside'), ...byArea('nav')];
const footerSecs = byArea('footer');
const slot = (s: PlanSection): string =>
  `      <ds-container kind="section" name="${s.id}"><div app-${page}-${s.id}-section></div></ds-container>`;

const tplLines: string[] = [`  <ds-container kind="page">`];
/** existing-page: the host IS the source template — wrappers, rows, styles and control flow
 *  stay byte-identical; only each preserved block becomes its slot. */
const sourceHost = (): string => {
  const rawFile = path.join(pageDir, 'docs', 'source', 'template.raw.html');
  if (!fs.existsSync(rawFile)) { console.log(`WARN: falta ${rawFile}; se emite la cadena canónica.`); return ''; }
  const raw = fs.readFileSync(rawFile, 'utf8');
  const ids = new Set(plan.sections.map(s => s.id));
  const { blocks } = splitSource(raw);
  const unknown = blocks.filter(b => !ids.has(b.id));
  if (unknown.length) console.log(`WARN: bloques sin sección en el plan: ${unknown.map(b => b.id).join(', ')}.`);
  return renderSlotHost(raw, blocks.filter(b => ids.has(b.id)), (id) => `<div app-${page}-${id}-section></div>`);
};
/** Area chrome (classes on the source's ds-container kind=area) survives on the slot. */
const areaClass = (name: string): string => {
  const a = inventory?.areas?.find(x => x.name === name || slug(x.name) === name);
  return a?.classes ? ` class="${a.classes}"` : '';
};
const pushArea = (name: string, secs: PlanSection[]): void => {
  if (!secs.length) return;
  tplLines.push(`    <ds-container kind="area" name="${name}"${areaClass(name)}>`);
  for (const s of secs) tplLines.push(slot(s));
  tplLines.push(`    </ds-container>`);
};
pushArea('header', headerSecs);
pushArea('aside', asideSecs);
tplLines.push(`    <ds-container kind="area" name="body"${areaClass('body')}>`);
tplLines.push(`      <ds-container kind="row">`);
for (const s of pageSections) tplLines.push(`        <ds-container kind="section" name="${s.id}"><div app-${page}-${s.id}-section></div></ds-container>`);
tplLines.push(`      </ds-container>`);
tplLines.push(`    </ds-container>`);
pushArea('footer', footerSecs);
tplLines.push(`  </ds-container>`);
const integratorTpl = (normalize ? sourceHost() : '') || tplLines.join('\n');
void containerKind; // kept as a CLI option for compatibility (areas are used now)

// ---------------------------------------------------------------------------
// preserved markup — design-system / directive dependencies of a SOURCE template
// ---------------------------------------------------------------------------
/** tag → component class (design system). Unknown tags are reported, never guessed. */
const DS_TAG_CLASS: Record<string, string> = {
  'ds-container': 'DsContainerComponent', 'ds-badge': 'DsBadgeComponent',
  'ds-button': 'DsButtonComponent', 'ds-icon': 'DsIconComponent',
  'ds-table': 'DsTableComponent', 'ds-surface': 'DsSurfaceComponent',
  'ds-kpi-card': 'DsKpiCardComponent', 'ds-form-field': 'DsFormFieldComponent',
  'ds-form-input': 'DsFormInputComponent', 'ds-form-select': 'DsFormSelectComponent',
  'ds-form-textarea': 'DsFormTextareaComponent', 'ds-form-checkbox': 'DsFormCheckboxComponent',
  'ds-pagination': 'DsPaginationComponent', 'ds-tabs': 'DsTabsComponent',
  'ds-empty-state': 'DsEmptyStateComponent', 'ds-error-banner': 'DsErrorBannerComponent',
};
const DS_TAG_UX = new Set(['DsErrorBannerComponent']);

/** `./business/x/y.ts` (a page-level import) → `../business/x/y.ts` (a section-level import). */
const sectionRelative = (from: string): string => from.replace(/^\.\//, '../');

/** badge/chip/pill spans → <ds-badge>, keeping the visible text verbatim. */
const migrateBadges = (html: string): string =>
  html.replace(/<span[^>]*class="[^"]*(?:\b(?:badge|tag|pill|chip)s?\b|rounded-full)[^"]*"[^>]*>([\s\S]*?)<\/span>/gi,
    (whole: string, inner: string) => {
      const text = inner.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
      return text && text.length <= 30 ? `<ds-badge>${inner}</ds-badge>` : whole;
    });

/** Escapes preserved markup so it can live inside a TS template literal. */
const asTemplateLiteral = (html: string): string =>
  html.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');

/** What a preserved template needs to compile: DS components, router and transloco. */
const preservedDeps = (html: string): { design: string[]; ux: string[]; routerLink: boolean; transloco: boolean } => {
  const ds = new Set<string>();
  for (const m of html.matchAll(/<(ds-[a-z0-9-]+)/g)) {
    const cls = DS_TAG_CLASS[m[1]];
    if (cls) ds.add(cls);
    else console.log(`WARN: <${m[1]}> sin componente DS conocido.`);
  }
  return {
    design: [...ds].filter(c => !DS_TAG_UX.has(c)).sort(),
    ux: [...ds].filter(c => DS_TAG_UX.has(c)).sort(),
    routerLink: /\brouterLink\b/.test(html),
    transloco: /\|\s*transloco\b/.test(html),
  };
};


const sectionClasses = plan.sections.map(s => `${stem}${kebabToPascal(s.id)}Section`);
// The preserved host keeps the source's own bindings (`(scroll)="state.…"`), so the integrator
// must expose the SAME state service — but only in that case (design-first stays dumb).
const deps = preservedDeps(integratorTpl);
const needsState = normalize && /\bstate\.\w+/.test(integratorTpl);
const stateClass = inventory?.stateService || `${stem}StateService`;
const stateFrom = sectionRelative(
  inventory?.businessImports?.find(b => b.name === stateClass)?.from ?? `./business/state/${page}.state.service`,
);
const hostImports = [...new Set([...deps.design, ...deps.ux, ...(deps.transloco ? ['TranslocoPipe'] : []), ...(deps.routerLink ? ['RouterLink'] : [])])].sort();
const coreImports = ['ChangeDetectionStrategy', 'Component', ...(needsState ? ['inject'] : [])].sort();

const integratorContent = [
  jdoc([
    `Integrator: ${page}.universal.integrator.ts`,
    'en: Single universal integrator — the composition root. Places the dumb sibling',
    '    sections on the host chain (canonical ds-container chain, or the preserved source',
    `    template in route existing-page).${needsState ? '' : ' Exposes no business injection.'}`,
    'es: Integrador universal único; coloca las secciones sobre la cadena de la página.',
  ]),
  `import { ${coreImports.join(', ')} } from '@angular/core';`,
  deps.transloco ? `import { TranslocoPipe } from '@jsverse/transloco';` : undefined,
  deps.routerLink ? `import { RouterLink } from '@angular/router';` : undefined,
  deps.design.length ? `import { ${deps.design.join(', ')} } from '@shared/design';` : undefined,
  deps.ux.length ? `import { ${deps.ux.join(', ')} } from '@shared/ux';` : undefined,
  needsState ? `import { ${stateClass} } from '${stateFrom}';` : undefined,
  `import { ${sectionClasses.join(', ')} } from '../sections';`,
  ``,
  `@Component({`,
  `  standalone: true,`,
  `  selector: '[${page}-universal-integrator]',`,
  `  imports: [${[...hostImports, ...sectionClasses].join(', ')}],`,
  `  changeDetection: ChangeDetectionStrategy.OnPush,`,
  `  host: { class: 'flex flex-col h-full w-full' },`,
  `  template: \``,
  integratorTpl,
  `\`,`,
  `})`,
  needsState
    ? `export class ${stem}UniversalIntegrator {\n  protected readonly state = inject(${stateClass});\n}`
    : `export class ${stem}UniversalIntegrator {}`,
  ``,
].filter(l => l !== undefined).join('\n');
ok = applyArtifact(codeAction, path.join(pageDir, 'integrators', `${page}.universal.integrator.ts`), integratorContent) && ok;
ok = applyArtifact(codeAction, path.join(pageDir, 'integrators', 'index.ts'), `export * from './${page}.universal.integrator';\n`) && ok;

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
  if (s.badges.length && !s.stat) {
    dsImports.add('DsBadgeComponent');
    tpl.push(`    <div class="flex flex-wrap gap-2">`);
    s.badges.forEach((_, i) => tpl.push(`      <ds-badge>{{ '${k}_BADGE_${i + 1}' | transloco }}</ds-badge>`));
    tpl.push(`    </div>`);
  }

  const columns = s.table ? s.table.headers.map(h => ({ key: slug(h), label: unescapeAttr(h) })) : [];

  if (s.items.length) {
    uxImports.add('DsErrorBannerComponent');
    tpl.push(`    @if (state.isLoading()) { <p class="text-sm text-gray-500">{{ '${key}.LOADING' | transloco }}</p> }`);
    tpl.push(`    @if (state.error()) { <ds-error-banner>{{ state.error() }}</ds-error-banner> }`);
    if (s.table) {
      dsImports.add('DsTableComponent');
      tpl.push(`    <ds-table [columns]="columns" [rows]="state.items()"></ds-table>`);
    } else if (s.stat) {
      // KPI heuristic → a grid of ds-kpi-card (value + label)
      dsImports.add('DsKpiCardComponent');
      tpl.push(`    <div class="grid gap-4" style="grid-template-columns: repeat(${Math.max(2, s.columns)}, minmax(0, 1fr));">`);
      tpl.push(`      @for (item of state.items(); track item.id) {`);
      tpl.push(`        <ds-kpi-card [value]="item.value || item.label || item.id" [label]="item.label"></ds-kpi-card>`);
      tpl.push(`      }`);
      tpl.push(`    </div>`);
    } else if (s.layoutKind === 'grid' && s.columns > 1) {
      // inner container structure: the source grid → a ROW of `columns` proportional cells
      dsImports.add('DsSurfaceComponent');
      tpl.push(`    <div class="grid gap-4" style="grid-template-columns: repeat(${s.columns}, minmax(0, 1fr));">`);
      tpl.push(`      @for (item of state.items(); track item.id) {`);
      tpl.push(`        <ds-surface>{{ item.label || item.id }}</ds-surface>`);
      tpl.push(`      }`);
      tpl.push(`    </div>`);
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
  // form field kind → the matching ds-form-* control
  const FIELD_DS: Record<string, string> = {
    input: 'DsFormInputComponent', select: 'DsFormSelectComponent',
    textarea: 'DsFormTextareaComponent', checkbox: 'DsFormCheckboxComponent',
  };
  const FIELD_TAG: Record<string, string> = {
    input: 'ds-form-input', select: 'ds-form-select',
    textarea: 'ds-form-textarea', checkbox: 'ds-form-checkbox',
  };
  for (const f of s.fields) {
    const kind = f.kind ?? 'input';
    dsImports.add('DsFormFieldComponent');
    dsImports.add(FIELD_DS[kind]);
    tpl.push(`    <ds-form-field label="${unescapeAttr(f.name)}">`);
    const typeAttr = kind === 'input' ? ` type="${f.type === 'number' ? 'number' : 'text'}"` : '';
    tpl.push(`      <${FIELD_TAG[kind]} name="${f.name}"${typeAttr}></${FIELD_TAG[kind]}>`);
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

// ---------------------------------------------------------------------------
// normalize — preserved markup (route `existing-page`): same component shell, but the
// template is the SOURCE markup, migrated to the design system where it is safe.
// ---------------------------------------------------------------------------
/** tag → component class (design system). Unknown tags are reported, never guessed. */
function sectionContentVerbatim(s: PlanSection): string | null {
  const file = path.join(sectionsSrcDir, `${s.id}.html`);
  if (!fs.existsSync(file)) return null;
  const html = migrateBadges(fs.readFileSync(file, 'utf8'));
  const stateClass = inventory?.stateService || `${stem}StateService`;
  const stateFrom = sectionRelative(
    inventory?.businessImports?.find(b => b.name === stateClass)?.from
      ?? `./business/state/${page}.state.service`,
  );

  const ds = new Set<string>();
  for (const m of html.matchAll(/<(ds-[a-z0-9-]+)/g)) {
    const cls = DS_TAG_CLASS[m[1]];
    if (cls) ds.add(cls);
    else console.log(`WARN: <${m[1]}> sin componente DS conocido (sección '${s.id}').`);
  }
  const fromDesign = [...ds].filter(c => !DS_TAG_UX.has(c)).sort();
  const fromUx = [...ds].filter(c => DS_TAG_UX.has(c)).sort();
  const routerLink = /\brouterLink\b/.test(html);
  const transloco = /\|\s*transloco\b/.test(html);

  // page-class members the preserved markup still calls (computed / helpers)
  const memberNames = baseSource ? membersUsedIn(html, baseSource) : [];
  const decls = memberNames.map(n => extractMember(baseSource, n)).filter((d): d is string => !!d);

  const core = new Set<string>(['ChangeDetectionStrategy', 'Component', 'inject']);
  for (const d of decls) for (const tok of ['computed', 'signal', 'effect']) if (new RegExp(`\\b${tok}\\s*\\(`).test(d)) core.add(tok);

  const imports = [...(transloco ? ['TranslocoPipe'] : []), ...(routerLink ? ['RouterLink'] : []), ...fromDesign, ...fromUx].sort();
  const lines: (string | undefined)[] = [
    jdoc([
      `Section: ${page}-${s.id}.section.ts`,
      'en: Dumb sibling section holding the PRESERVED source markup (route existing-page).',
      '    Reads the page-scoped state; design-system components are imported as used.',
      'es: Sección tonta con el marcado preservado de la fuente (ruta existing-page).',
    ]),
    `import { ${[...core].sort().join(', ')} } from '@angular/core';`,
    transloco ? `import { TranslocoPipe } from '@jsverse/transloco';` : undefined,
    routerLink ? `import { RouterLink } from '@angular/router';` : undefined,
    fromDesign.length ? `import { ${fromDesign.join(', ')} } from '@shared/design';` : undefined,
    fromUx.length ? `import { ${fromUx.join(', ')} } from '@shared/ux';` : undefined,
    `import { ${stateClass} } from '${stateFrom}';`,
    ``,
    `@Component({`,
    `  standalone: true,`,
    `  selector: '[app-${page}-${s.id}-section]',`,
    imports.length ? `  imports: [${imports.join(', ')}],` : undefined,
    `  changeDetection: ChangeDetectionStrategy.OnPush,`,
    `  host: { class: 'block w-full' },`,
    `  template: \``,
    asTemplateLiteral(html),
    `\`,`,
    `})`,
    `export class ${stem}${kebabToPascal(s.id)}Section {`,
    `  protected readonly state = inject(${stateClass});`,
    ...decls,
    `}`,
    ``,
  ];
  return lines.filter((l): l is string => typeof l === 'string').join('\n');
}

const sectionBases: string[] = [];
for (const s of plan.sections) {
  const base = `${page}-${s.id}.section`;
  sectionBases.push(base);
  let content = sectionContent(s);
  if (normalize) {
    const preserved = sectionContentVerbatim(s);
    if (preserved) content = preserved;
    else console.log(`WARN: sin marcado preservado para '${s.id}' — se emite el esqueleto canónico.`);
  }
  ok = applyArtifact(codeAction, path.join(pageDir, 'sections', `${base}.ts`), content) && ok;
}
ok = applyArtifact(codeAction, path.join(pageDir, 'sections', 'index.ts'), sectionBases.map(b => `export * from './${b}';`).join('\n') + '\n') && ok;

// ---------------------------------------------------------------------------
// business — models, data (mock ⇄ api-sdk), state — only when the source has none
// (the source's own business/ is PRESERVED; see preserveBusiness above)
// ---------------------------------------------------------------------------
/** Table headers are kebab (lead-info): a property name is quoted when it is not an identifier. */
const isIdent = (s: string): boolean => /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(s);
const itemFields = plan.models[0]?.fields ?? [{ name: 'id', type: 'string' }, { name: 'label', type: 'string' }];
const modelContent = [
  jdoc([
    `Model: ${page}.model.ts`,
    'en: Typed page models (business/models). No `any`.',
    'es: Modelos tipados de la página.',
  ]),
  `export interface ${stem}Item {`,
  ...itemFields.map(f => `  ${isIdent(f.name) ? f.name : JSON.stringify(f.name)}${f.name === 'id' ? '' : '?'}: ${f.type};`),
  `}`,
  ``,
  `export interface ${stem}Model {`,
  `  title: string;`,
  `  items: ${stem}Item[];`,
  `}`,
  ``,
].join('\n');
if (!preserveBusiness) ok = applyArtifact(keep, path.join(pageDir, 'business', 'models', `${page}.model.ts`), modelContent) && ok;

const mockItems = plan.sections.flatMap(s => s.items).slice(0, 8);
const mockJson = JSON.stringify(mockItems, null, 2).split('\n').map(l => '  ' + l).join('\n').replace(/^  /, '');
const dataContent = [
  jdoc([
    `Data: ${page}.data.service.ts`,
    'en: Data access. The DESIGN layer ships LOCAL mock data (fictional view). Hitting the',
    '    real backend belongs to the LOGIC layer (separate): wire the endpoint there and set',
    '    useMock=false — no raw HttpClient, the module gateway / api-sdk is the single contact.',
    'es: Acceso a datos. La capa de DISEÑO aporta mock local (vista ficticia). El backend real',
    '    pertenece a la CAPA DE LÓGICA (separada): cablear el endpoint ahí y poner useMock=false.',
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
if (!preserveBusiness) ok = applyArtifact(keep, path.join(pageDir, 'business', 'data', `${page}.data.service.ts`), dataContent) && ok;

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
if (!preserveBusiness) ok = applyArtifact(keep, path.join(pageDir, 'business', 'state', `${page}.state.service.ts`), stateContent) && ok;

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
if (!preserveBusiness) {
  ok = applyArtifact(keep, path.join(pageDir, 'i18n', 'es.json'), json(nest(i18nEs))) && ok;
  ok = applyArtifact(keep, path.join(pageDir, 'i18n', 'en.json'), json(nest(i18nEn))) && ok;
} else {
  console.log('PRESERVED: i18n/ (la fuente no usa claves — el marcado preservado es literal).');
}
const legacyI18n = path.join(pageDir, 'i18n', `${page}.i18n.json`);
if (action !== 'audit' && fs.existsSync(legacyI18n)) { fs.rmSync(legacyI18n); console.log(`REMOVED legacy: ${legacyI18n}`); }
// never leave a dangling empty i18n/ folder behind a preserved page
const i18nDir = path.join(pageDir, 'i18n');
if (action !== 'audit' && fs.existsSync(i18nDir) && !fs.readdirSync(i18nDir).length) fs.rmSync(i18nDir, { recursive: true });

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
/** <module>.routes.ts is SHARED: the check is "is this page wired?", never byte equality. */
const wiredRoutes = (c: string): boolean => c.includes(importLine) && c.includes(`path: '${page}'`);
if (action === 'audit') {
  if (!fs.existsSync(routesFile)) { console.log(`FAIL: missing ${routesFile}`); ok = false; }
  else if (!wiredRoutes(fs.readFileSync(routesFile, 'utf8'))) { console.log(`FAIL: página '${page}' sin cablear en ${routesFile}`); ok = false; }
  else { console.log(`PASS: ${routesFile}`); }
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
  if (wiredRoutes(c)) {
    console.log(`SKIP (routes already wired): ${routesFile}`);
  } else {
    if (!c.includes(importLine)) {
      const lines = c.split('\n');
      let last = -1;
      lines.forEach((l, i) => { if (/^import\s/.test(l)) last = i; });
      lines.splice(last + 1, 0, '', importLine);
      c = lines.join('\n');
    }
    if (!c.includes(`path: '${page}'`)) {
      const idx = c.lastIndexOf('];');
      if (idx >= 0) {
        let head = c.slice(0, idx);
        if (!/\n\s*$/.test(head)) head += '\n';
        c = head + routeLine + '\n' + c.slice(idx);
      } else {
        c = c.trimEnd() + '\n' + routeLine + '\n];\n';
      }
    }
    ensureDir(path.dirname(routesFile));
    fs.writeFileSync(routesFile, c, 'utf8');
    console.log(`PATCHED routes: ${routesFile}`);
  }
}

console.log(`\nPágina OMA '${page}' generada en ${pageDir} desde ${plan.inputs.html}`);
console.log(`Propuesta: ${path.join(pageDir, 'docs', 'proposal', 'proposal.md')}`);
console.log(`Siguiente: gate con angular-akuri-oma-page (ÁREA A + ÁREA B) → tools/03-run-gate/run-html-to-page.ts`);
finish(ok);
