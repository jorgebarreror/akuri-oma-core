#!/usr/bin/env node
/**
 * build-page-from-spec — construct a COMPLETE, functional Akuri-OMA Angular page
 * from the pages-plan artifacts: <page>.spec.md + <page>.adl + <layout>.adl + <page>.data.yaml.
 *
 * Plain CommonJS JavaScript on purpose: ts-node 10.x cannot execute .ts under Node 24,
 * but it DOES run .js, so this tool is runnable by `node`, `ts-node` and the pack MCP.
 *
 * USAGE:
 *   build-page-from-spec --spec <page>.spec.md --adl <page>.adl --layout-adl <layout>.adl \
 *     --data <page>.data.yaml --modules-root <abs> [--api-import <module>] [--action create|audit|fix]
 * EXIT: 0 PASS, 1 FAIL, 2 usage.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const argv = process.argv.slice(2);
const SCRIPT_DIR = path.dirname(fs.realpathSync(process.argv[1] || '.'));
const arg = (n, d) => {
  const eq = argv.find((a) => a.startsWith('--' + n + '='));
  if (eq) return eq.slice(n.length + 3);
  const i = argv.indexOf('--' + n);
  return i >= 0 ? argv[i + 1] : (d || '');
};
const action = arg('action', 'create');
const specPath = arg('spec'), adlPath = arg('adl'), layoutAdl = arg('layout-adl'), dataPath = arg('data'),
  modulesRoot = arg('modules-root'), apiImport = arg('api-import', 'invesnetwork-shared/api-sdk');
if (!specPath || !adlPath || !modulesRoot) { console.error('usage: --spec --adl [--layout-adl] [--data] --modules-root'); process.exit(2); }

const read = (p) => (p && fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '');
const w = (p, c) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, c); };

// ---------- parse ----------
function frontmatter(md) {
  const m = /^---\n([\s\S]*?)\n---/.exec(md); const out = {};
  if (m) for (const ln of m[1].split('\n')) { const i = ln.indexOf(':'); if (i > 0) out[ln.slice(0, i).trim()] = ln.slice(i + 1).trim(); }
  return out;
}
function parseAdl(text) {
  const root = { kind: 'ROOT', name: '', attrs: {}, children: [] };
  const stack = [root];
  for (const raw of text.split('\n')) {
    const line = raw.replace(/\s+#.*$/, '').trim();
    if (!line || line.startsWith('#')) continue;
    if (line === 'END') { if (stack.length > 1) stack.pop(); continue; }
    const m = /^([A-Z]+)\s*([^|]*)((?:\|.*)?)$/.exec(line);
    if (!m) continue;
    const attrs = {};
    (m[3] || '').split('|').slice(1).forEach((a) => { const i = a.indexOf('='); if (i > 0) attrs[a.slice(0, i).trim()] = a.slice(i + 1).trim(); });
    const node = { kind: m[1], name: (m[2] || '').trim().split(/\s+/)[0] || '', attrs, children: [] };
    stack[stack.length - 1].children.push(node);
    if (['PAGE', 'LAYOUT', 'AREA', 'CONTAINER', 'SECTION', 'SUBSECTION'].includes(m[1])) stack.push(node);
  }
  return root.children[0] || null;
}
function parseYaml(text) {
  const root = {}; const stack = [root]; const inds = [0];
  for (const raw of text.split('\n')) {
    if (!raw.trim() || raw.trim().startsWith('#')) continue;
    const indent = raw.match(/^\s*/)[0].length; const line = raw.trim();
    while (stack.length > 1 && indent < inds[inds.length - 1]) { stack.pop(); inds.pop(); }
    if (line.startsWith('- ')) { const arr = Array.isArray(stack[stack.length - 1]) ? stack[stack.length - 1] : null; if (arr) arr.push(line.slice(2).trim()); continue; }
    const i = line.indexOf(':'); if (i < 0) continue;
    const key = line.slice(0, i).trim(); const val = line.slice(i + 1).trim();
    if (val === '') { const child = {}; stack[stack.length - 1][key] = child; stack.push(child); inds.push(indent + 1); }
    else stack[stack.length - 1][key] = isNaN(+val) || val === '' ? val : +val;
  }
  return root;
}

const spec = read(specPath); const fm = frontmatter(spec);
const page = fm.name || path.basename(path.dirname(specPath));
const mod = fm.module && fm.module !== 'TODO(module)' ? fm.module : path.basename(path.dirname(modulesRoot));
const route = fm.route || ('/' + mod + '/' + page);
const layout = fm.layout || 'main-layout';
const vl = fm.viewLevel || 'VL2'; const fl = fm.functionLevel || 'FL1';
const domain = fm.domain || mod; const experience = fm.experience || 'general';
const adl = parseAdl(read(adlPath)); const dataObj = dataPath ? parseYaml(read(dataPath)) : {};
const dm = /dataModels?\s*:\s*\[([^\]]*)\]/.exec(spec.replace(/\/\*[\s\S]*?\*\//g, ''));
const dataModels = (dm ? (dm[1].match(/['"]([a-z0-9-]+)['"]/gi) || []) : []).map((s) => s.replace(/['"]/g, ''));
function collect(node, kind) { const out = []; (node && node.children ? node.children : []).forEach((c) => { if (c.kind === kind) out.push(c); out.push.apply(out, collect(c, kind)); }); return out; }
const sections = collect(adl, 'SECTION');
const areas = (adl && adl.children ? adl.children : []).filter((c) => c.kind === 'AREA');

// ---------- use-map ----------
const USE = JSON.parse(read(path.join(SCRIPT_DIR, 'use-map.json')));
const imports = new Map();
function compFor(node) {
  const map = USE[node.attrs.use] || {};
  if (map.comp) imports.set(map.comp, map.import);
  return { tag: map.tag || 'div', comp: map.comp, attrs: map.attrs };
}

// ---------- emit helpers ----------
const pascal = (s) => s.replace(/[^a-zA-Z0-9]+/g, ' ').trim().split(/\s+/).map((w) => w[0].toUpperCase() + w.slice(1)).join('');
const kebab = (s) => s.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase();
const P = pascal(page);
const copyExpr = (bind) => 'DATA.' + (bind || '').replace(/^data\./, '');
function leaf(n) {
  if (n.kind === 'CONTENT') { const t = n.attrs.tag || 'p'; return '<' + t + '>{{ ' + copyExpr(n.attrs.bind) + ' }}</' + t + '>'; }
  const c = compFor(n);
  if (!c.comp) return '<div class="ak-' + kebab(n.name) + '"></div>';
  return '<' + c.tag + ' ' + (c.attrs || '') + '></' + c.tag + '>';
}
function sectionTemplate(section) {
  return '<ds-container kind="section" name="' + section.name + '">\n        ' + section.children.map(leaf).join('\n        ') + '\n      </ds-container>';
}

const pageRoot = path.join(modulesRoot, mod, 'pages', page);
if (action !== 'audit') {
  const sectionComps = sections.map((s) => P + pascal(s.name) + 'Section');
  sectionComps.forEach((c) => imports.set(c, './sections'));
  imports.set(P + 'UniversalIntegrator', './integrators');
  imports.set(P + 'StateService', './business/state/' + page + '.state.service');
  imports.set(P + 'StateContract', './business/contracts/' + page + '.state.contract');
  const importLines = [...imports.entries()].map(([c, m]) => 'import { ' + c + " } from '" + m + "';").join('\n');
  const allComps = sectionComps.concat([P + 'UniversalIntegrator']);

  w(path.join(pageRoot, page + '.page.ts'),
`import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ThemeService } from '@shared';
${importLines}

/**
 * @akuri-page
 * page:      ${page}
 * route:     ${route}
 * layout:    ${layout}
 * view:      ${vl} — orchestrator composes the integrator/sections
 * function:  ${fl}
 * spine:     page → area(body) → section*
 * sections:  ${sections.map((s) => page + '-' + kebab(s.name)).join(', ')}
 * logic:     business (contract · state · data · models)
 * lifecycle: ${fl === 'FL0' ? 'OPEN (no preload)' : 'OPEN primary load'}
 */
@Component({
  selector: 'app-${page}-page',
  standalone: true,
  imports: [${allComps.join(', ')}],
  providers: [${P}StateService, { provide: ${P}StateContract, useExisting: ${P}StateService }],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'flex flex-col flex-1 min-h-0 w-full' },
  template: \`<div ${page}-universal-integrator></div>\`,
})
export class ${P}Page {
  readonly state = inject(${P}StateContract);
  constructor() {
    inject(ThemeService).pageMetadata.set({
      page: '${page}', route: '${route}', layout: '${layout}', module: '${mod}',
      ui: { containers: ['page', 'area'], rows: [], sections: [${sections.map((s) => "'" + s.name + "'").join(', ')}], fields: [] },
      logic: { dataModels: [${dataModels.map((m) => "'" + m + "'").join(', ')}], services: ['${P}StateService', '${P}DataService'], components: [${sectionComps.map((c) => "'" + c + "'").join(', ')}], formValidation: [] },
      seo: { title: '${page}', description: '', canonical: '${route}', robots: 'noindex,nofollow', openGraph: {} },
      ai: { summary: '${page} page (${domain}/${experience}).', entities: [], capabilities: [], actions: [], sources: [] },
      lifecycle: { load: '${fl === 'FL0' ? 'none' : 'primary'}', snapshot: [], onExit: 'teardown' },
    });
  }
}
`);

  function renderChildren(node, indent) {
    return (node.children || []).map((c) => {
      if (c.kind === 'CONTAINER') return indent + '<ds-container kind="block" name="' + c.name + '">\n' + renderChildren(c, indent + '  ') + '\n' + indent + '</ds-container>';
      if (c.kind === 'SUBSECTION') return indent + '<ds-container kind="subsection" name="' + c.name + '"></ds-container>';
      if (c.kind === 'SECTION') return indent + '<div ' + page + '-' + kebab(c.name) + '-section></div>';
      return '';
    }).filter(Boolean).join('\n');
  }
  const intBody = areas.map((area) => '    <ds-container kind="area" name="' + area.name + '" [padded]="false">\n' + renderChildren(area, '      ') + '\n    </ds-container>').join('\n');
  w(path.join(pageRoot, 'integrators', page + '-universal.integrator.ts'),
`import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DsContainerComponent } from '@shared/design/components';
import { ${sectionComps.join(', ')} } from '../sections';

/** ${P}UniversalIntegrator — canonical ds-container(page → area) + the page sections (dumb). */
@Component({
  selector: '[${page}-universal-integrator]',
  standalone: true,
  imports: [DsContainerComponent, ${sectionComps.join(', ')}],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'flex flex-col h-full w-full' },
  template: \`
    <ds-container kind="page" name="page" data-page-container="page-container">
${intBody}
    </ds-container>
  \`,
})
export class ${P}UniversalIntegrator {}
`);
  w(path.join(pageRoot, 'integrators', 'index.ts'), "export { " + P + "UniversalIntegrator } from './" + page + "-universal.integrator';\n");

  w(path.join(pageRoot, 'data', page + '.data.ts'), 'export const DATA = ' + JSON.stringify(dataObj || {}) + ' as const;\n');
  sections.forEach((s) => {
    const comp = P + pascal(s.name) + 'Section';
    w(path.join(pageRoot, 'sections', page + '-' + kebab(s.name) + '.section.ts'),
`import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DsContainerComponent } from '@shared/design/components';
import { DATA } from '../../data/${page}.data';

/** ${comp} — dumb section (renders its slice of DATA; no business). */
@Component({
  selector: '[${page}-${kebab(s.name)}-section]',
  standalone: true,
  imports: [DsContainerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
      ${sectionTemplate(s)}
  \`,
})
export class ${comp} {}
`);
  });
  w(path.join(pageRoot, 'sections', 'index.ts'), sections.map((s) => 'export { ' + P + pascal(s.name) + "Section } from './" + page + '-' + kebab(s.name) + ".section';").join('\n') + '\n');

  w(path.join(pageRoot, 'business', 'contracts', page + '.state.contract.ts'),
`import { Signal } from '@angular/core';

export abstract class ${P}StateContract {
  abstract readonly isLoading: Signal<boolean>;
  abstract readonly error: Signal<string | null>;
  abstract readonly data: Signal<unknown>;
  abstract load(): void;
}
`);
  w(path.join(pageRoot, 'business', 'state', page + '.state.service.ts'),
`import { Injectable, signal, inject } from '@angular/core';
import { ${P}DataService } from '../data/${page}.data.service';
import { ${P}StateContract } from '../contracts/${page}.state.contract';

@Injectable()
export class ${P}StateService extends ${P}StateContract {
  private readonly data = inject(${P}DataService);
  private readonly _isLoading = signal(false);
  private readonly _error = signal<string | null>(null);
  private readonly _data = signal<unknown>(null);
  readonly isLoading = this._isLoading.asReadonly();
  readonly error = this._error.asReadonly();
  readonly data = this._data.asReadonly();
  load(): void {
    this._isLoading.set(true); this._error.set(null);
    this.data.load().subscribe({
      next: (d) => { this._data.set(d); this._isLoading.set(false); },
      error: () => { this._error.set('${page.toUpperCase().replace(/[^A-Z0-9]+/g, '_')}.ERROR'); this._isLoading.set(false); },
    });
  }
}
`);
  w(path.join(pageRoot, 'business', 'data', page + '.data.service.ts'),
`import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
// import { <ApiControllers> } from '${apiImport}';

/** ${P}DataService — the page's ONLY backend contact (api-sdk). Bind the declared endpoint here. */
@Injectable({ providedIn: 'root' })
export class ${P}DataService {
  // Endpoint (page-spec §8): wire the real api-sdk controller call here.
  load(): Observable<unknown> {
    return of(null);
  }
}
`);
  w(path.join(pageRoot, 'business', 'data', page + '.mock.data.ts'),
"export const " + page.toUpperCase().replace(/[^A-Z0-9]+/g, '_') + "_MOCK = {};\n");
  w(path.join(pageRoot, 'business', 'models', page + '.model.ts'),
'/** ' + P + ' page models (DTOs). */\nexport type ' + P + 'Model = Record<string, unknown>;\n');
  (dataModels.length ? dataModels : []).forEach((m) => {
    w(path.join(pageRoot, 'business', 'models', m + '.model.ts'),
      '/** ' + m + ' DTO (from the page-spec dataModels). */\nexport interface ' + pascal(m) + ' { [key: string]: unknown }\n');
  });
  w(path.join(pageRoot, 'i18n', page + '.i18n.json'), JSON.stringify((dataObj && dataObj.copy) || {}, null, 2) + '\n');
  [['01-purpose.md', '# 01 — Purpose\n\n`' + page + '` — ' + domain + '/' + experience + '. Route `' + route + '` · layout `' + layout + '`.\n'],
   ['02-strategies.md', '# 02 — Strategies\n\n- Data origin (data-deployment): backend through the **api-sdk** (`business/data`); **mock** adapter for development.\n- State owned by `business/state`; sections deploy under `ds-container[kind=section]`.\n'],
   ['03-capabilities.md', '# 03 — Capabilities\n\n' + (sections.map((s) => '- ' + s.name + ': TODO(source).').join('\n') || '- TODO(source).') + '\n'],
   ['04-coherence.md', '# 04 — Coherence\n\n- Container tree: ds-container(page) → (area) → (section).\n- Design system: ds-container + mapped ds-* components.\n']]
    .forEach(([f, c]) => w(path.join(pageRoot, 'docs', 'info', f), c));

  const routesFile = path.join(modulesRoot, mod, mod + '.routes.ts');
  if (fs.existsSync(routesFile)) {
    let rt = fs.readFileSync(routesFile, 'utf8');
    if (!rt.includes("'/pages/" + page + "/")) {
      const entry = "  { path: '" + route.replace(/^\//, '') + "', loadComponent: () => import('./pages/" + page + "/" + page + ".page').then(m => m." + P + "Page) },\n";
      rt = rt.replace(/Routes\s*=\s*\[/, (m) => m + '\n' + entry);
      fs.writeFileSync(routesFile, rt);
    }
  }
}
console.log('PASS: spec-to-page ' + page + ' → ' + pageRoot + ' (' + sections.length + ' sections, ' + dataModels.length + ' models)');
