#!/usr/bin/env ts-node
/**
 * lib: analyze — deterministic HTML → Akuri-OMA integration plan.
 * en: Parses an input HTML/CSS/JS page into sections, maps HTML elements to the
 *     design-system vocabulary, extracts data models + mock items, and produces an
 *     IntegrationPlan (docs/proposal/integration.plan.json) plus a human proposal.
 *     Regex/stack based, no external deps — the LLM refines the plan; the plan is the
 *     contract the builder consumes and the tools audit.
 * es: Analiza una página HTML/CSS/JS y produce el plan de integración OMA.
 * USAGE: imported by analyze-html.ts / build-html-page.ts — never run directly.
 */
import * as fs from 'fs';
import * as path from 'path';
import { IntegrationPlan, PlanField, PlanModel, PlanSection } from '../../tools/lib/common';
import { kebabToPascal, kebabToUpperSnake } from './tsgen';

export const slug = (s: string): string =>
  (s || '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48) || 'section';

export const humanize = (s: string): string =>
  s.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim().replace(/\b\w/g, c => c.toUpperCase());

export const stripTags = (s: string): string =>
  s.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ').trim();

export const unescapeAttr = (s: string): string => stripTags(s);

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
const STRUCT = new Set(['header', 'nav', 'main', 'section', 'article', 'aside', 'footer', 'form', 'table']);

export interface Block { tag: string; attrs: string; inner: string; depth: number; start: number; end: number; }

/** Stack-based walk: returns structural blocks (and id-bearing divs) at depth <= 2. */
export function blocks(html: string): Block[] {
  const out: Block[] = [];
  const re = /<(\/?)\s*([a-zA-Z][a-zA-Z0-9-]*)([^>]*?)(\/?)>/g;
  const stack: { tag: string; attrs: string; depth: number; innerStart: number; start: number }[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const closing = m[1] === '/';
    const tag = m[2].toLowerCase();
    const attrs = m[3] || '';
    const selfClose = m[4] === '/';
    if (closing) {
      for (let i = stack.length - 1; i >= 0; i--) {
        if (stack[i].tag === tag) {
          const open = stack.splice(i, 1)[0];
          if (STRUCT.has(tag) || (tag === 'div' && /\bid\s*=/.test(open.attrs))) {
            out.push({ tag, attrs: open.attrs, inner: html.slice(open.innerStart, m.index), depth: open.depth, start: open.start, end: m.index + m[0].length });
          }
          break;
        }
      }
    } else if (!VOID.has(tag) && !selfClose) {
      stack.push({ tag, attrs, depth: stack.length, innerStart: re.lastIndex, start: m.index });
    }
  }
  return out;
}

function attr(a: string, name: string): string | undefined {
  const m = a.match(new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return m ? (m[1] ?? m[2] ?? m[3]) : undefined;
}

function all(re: RegExp, s: string): RegExpMatchArray[] {
  const out: RegExpMatchArray[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) out.push(m as unknown as RegExpMatchArray);
  return out;
}

export function analyzeHtml(html: string): { title: string; lang: string; sections: PlanSection[]; warnings: string[] } {
  const warnings: string[] = [];
  const clean = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '');

  const title = stripTags((clean.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '');
  const lang = (html.match(/<html[^>]*\blang\s*=\s*["']([^"']+)/i) || [])[1] || 'es';

  // 1) drop generic wrappers (main/div) that contain another block; 2) keep outermost
  //    semantic blocks so a <section> wins over the <table>/<nav> nested inside it.
  const raw = blocks(clean);
  const nonWrapper = raw.filter(b =>
    !((b.tag === 'main' || b.tag === 'div') && raw.some(o => o !== b && o.start > b.start && o.end <= b.end)));
  const bs = nonWrapper.filter(b => !nonWrapper.some(o => o !== b && o.start < b.start && o.end >= b.end));
  const sections: PlanSection[] = [];
  const seen = new Set<string>();

  bs.forEach((b, i) => {
    const idRaw = attr(b.attrs, 'id') || attr(b.attrs, 'aria-label') || attr(b.attrs, 'data-section') || '';
    const heading = stripTags((b.inner.match(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/i) || [])[1] || '');
    const id = slug(idRaw || heading || `${b.tag}-${i + 1}`);
    if (seen.has(id)) return;
    seen.add(id);

    const texts = all(/<p[^>]*>([\s\S]*?)<\/p>/gi, b.inner).map(x => stripTags(x[1])).filter(Boolean);
    const listItems = all(/<li[^>]*>([\s\S]*?)<\/li>/gi, b.inner).map(x => stripTags(x[1])).filter(Boolean);
    const buttons = all(/<button[^>]*>([\s\S]*?)<\/button>/gi, b.inner).map(x => stripTags(x[1])).filter(Boolean);
    const btnLinks = all(/<a[^>]*class\s*=\s*["'][^"']*\bbtn\b[^"']*["'][^>]*>([\s\S]*?)<\/a>/gi, b.inner).map(x => stripTags(x[1])).filter(Boolean);
    const links = all(/<a[^>]*href\s*=\s*["']([^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi, b.inner)
      .map(x => ({ href: x[1], label: stripTags(x[2]) }))
      .filter(l => l.label && !l.href.startsWith('#'));
    const actions = [...buttons, ...btnLinks];

    const fields: PlanField[] = [];
    for (const inp of all(/<input[^>]*>/gi, b.inner)) {
      const name = attr(inp[0], 'name') || attr(inp[0], 'id') || attr(inp[0], 'placeholder') || 'field';
      const type = attr(inp[0], 'type') || 'text';
      if (['submit', 'button', 'hidden'].includes(type)) continue;
      fields.push({ name: slug(name), type: type === 'number' ? 'number' : type === 'checkbox' ? 'boolean' : 'string' });
    }
    for (const ta of all(/<textarea[^>]*>/gi, b.inner)) {
      fields.push({ name: slug(attr(ta[0], 'name') || attr(ta[0], 'id') || 'notes'), type: 'string' });
    }
    for (const se of all(/<select[^>]*>/gi, b.inner)) {
      fields.push({ name: slug(attr(se[0], 'name') || attr(se[0], 'id') || 'option'), type: 'string' });
    }

    let table: { headers: string[]; rows: string[][] } | undefined;
    const tableMatch = b.inner.match(/<table[\s\S]*?<\/table>/i);
    if (tableMatch) {
      const headers = all(/<th[^>]*>([\s\S]*?)<\/th>/gi, tableMatch[0]).map(x => stripTags(x[1])).filter(Boolean);
      const rows = all(/<tr[^>]*>([\s\S]*?)<\/tr>/gi, tableMatch[0])
        .map(r => all(/<td[^>]*>([\s\S]*?)<\/td>/gi, r[1]).map(c => stripTags(c[1])))
        .filter(r => r.length > 0);
      if (headers.length || rows.length) table = { headers, rows };
    }

    const ds = new Set<string>(['ds-container']);
    if (actions.length) ds.add('ds-button');
    if (fields.length) { ds.add('ds-form-field'); ds.add('ds-input'); }
    if (table) { ds.add('ds-table'); ds.add('ds-surface'); }
    if (listItems.length >= 2) ds.add('ds-surface');

    let items: Record<string, string>[] = [];
    if (table && table.rows.length) {
      items = table.rows.map((r, ri) => {
        const rec: Record<string, string> = {};
        (table!.headers.length ? table!.headers : r.map((_, ci) => `col${ci + 1}`)).forEach((h, ci) => { rec[slug(h)] = r[ci] ?? ''; });
        rec['id'] = String(ri + 1);
        return rec;
      });
    } else if (listItems.length >= 2) {
      items = listItems.map((t, ri) => ({ id: String(ri + 1), label: t }));
    }

    const dataModel = items.length ? null : null; // filled by buildPlan (needs page stem)

    sections.push({
      id, name: heading || humanize(idRaw || id), tag: b.tag, heading,
      texts, actions, links, fields, items, table,
      dsComponents: [...ds], dataModel,
    });
  });

  if (sections.length === 0) {
    warnings.push('No se detectaron bloques estructurales (header/main/section/...). Se generará una única sección raíz.');
    sections.push({
      id: 'root', name: 'Root', tag: 'main', heading: title, texts: [], actions: [], links: [],
      fields: [], items: [], dsComponents: ['ds-container'], dataModel: null,
    });
  }
  if (!title) warnings.push('HTML sin <title>; la página usará el nombre derivado del parámetro --page.');
  return { title, lang, sections, warnings };
}

export interface HtmlInput { html: string; css: string; js: string; files: string[]; }

export function readHtmlInput(inputPath: string): HtmlInput {
  const abs = path.resolve(inputPath);
  const files: string[] = [];
  let html = '', css = '', js = '';
  const readInto = (f: string) => {
    files.push(f);
    const c = fs.readFileSync(f, 'utf8');
    if (/\.html?$/i.test(f)) html += c + '\n';
    else if (/\.css$/i.test(f)) css += c + '\n';
    else if (/\.m?js$/i.test(f)) js += c + '\n';
  };
  if (fs.statSync(abs).isDirectory()) {
    const walk = (d: string) => {
      for (const e of fs.readdirSync(d, { withFileTypes: true })) {
        const p = path.join(d, e.name);
        if (e.isDirectory()) walk(p);
        else if (/\.(html?|css|m?js)$/i.test(e.name)) readInto(p);
      }
    };
    walk(abs);
  } else {
    readInto(abs);
  }
  return { html, css, js, files };
}

export interface BuildPlanOpts {
  inputPath: string; moduleRoot: string; designSystem: string; apiSdk: string;
  page: string; layout: string; route?: string;
}

export function buildPlan(o: BuildPlanOpts): IntegrationPlan {
  const input = readHtmlInput(o.inputPath);
  const { title, lang, sections, warnings } = analyzeHtml(input.html);
  const stem = kebabToPascal(o.page);
  const route = o.route || `/${o.layout}/${path.basename(o.moduleRoot)}/${o.page}`;

  // models: one per section that carries items/table, named <stem> (page-level DTO)
  const models: PlanModel[] = [];
  const anyItems = sections.some(s => s.items.length);
  if (anyItems) {
    const fields: PlanField[] = [{ name: 'id', type: 'string' }, { name: 'label', type: 'string' }];
    for (const s of sections) if (s.table) for (const h of s.table.headers) {
      const n = slug(h); if (!fields.some(f => f.name === n)) fields.push({ name: n, type: 'string' });
    }
    models.push({ name: o.page, fields });
  }
  sections.forEach(s => { if (s.items.length) s.dataModel = o.page; });

  // i18n: key <PAGE>.<SECTION> with TITLE/BODY/ACTION
  const pageKey = kebabToUpperSnake(o.page);
  const es: Record<string, string> = {};
  const en: Record<string, string> = {};
  for (const s of sections) {
    const k = `${pageKey}.${kebabToUpperSnake(s.id)}`;
    es[`${k}_TITLE`] = s.heading || humanize(s.id);
    en[`${k}_TITLE`] = s.heading || humanize(s.id);
    if (s.texts[0]) { es[`${k}_BODY`] = s.texts[0]; en[`${k}_BODY`] = s.texts[0]; }
    if (s.actions[0]) { es[`${k}_ACTION`] = s.actions[0]; en[`${k}_ACTION`] = s.actions[0]; }
  }
  if (title) { es[`${pageKey}_TITLE`] = title; en[`${pageKey}_TITLE`] = title; }

  // design system usage
  const components = [...new Set(sections.flatMap(s => s.dsComponents))].sort();
  const tokens = [...new Set(Array.from(input.css.matchAll(/--[a-z0-9-]+/gi)).map(m => m[0]))].sort();
  if (!input.css) warnings.push('Sin CSS de entrada: los estilos se resuelven solo con el design system.');

  const plan: IntegrationPlan = {
    generatedBy: 'angular-akuri-html-to-page',
    version: '1.0.0',
    inputs: {
      html: path.resolve(o.inputPath), moduleRoot: path.resolve(o.moduleRoot),
      designSystem: path.resolve(o.designSystem), apiSdk: path.resolve(o.apiSdk),
      page: o.page, layout: o.layout, route,
    },
    source: { title, lang },
    page: { name: o.page, stem, selector: `app-${o.page}`, layout: o.layout, route, dataOrigin: 'mock' },
    sections, models,
    i18n: { es, en },
    designSystem: { path: path.resolve(o.designSystem), components, tokens },
    warnings,
  };
  return plan;
}

export function renderProposal(plan: IntegrationPlan): string {
  const L: string[] = [];
  L.push(`# Propuesta de integración — ${plan.page.name}`);
  L.push('');
  L.push(`> Generado por \`${plan.generatedBy}\` v${plan.version} · entrada: \`${plan.inputs.html}\``);
  L.push('');
  L.push('## 1. Resumen');
  L.push('');
  L.push(`- Página: **${plan.page.stem}** (\`${plan.page.selector}\`)`);
  L.push(`- Ruta: \`${plan.page.route}\` · layout: \`${plan.page.layout}\``);
  L.push(`- Origen de data: **${plan.page.dataOrigin}** (mock local conmutable a api-sdk en \`business/data\`)`);
  L.push(`- Design system: \`${plan.designSystem.path}\``);
  L.push(`- api-sdk: \`${plan.inputs.apiSdk}\``);
  L.push(`- Secciones detectadas: ${plan.sections.length}`);
  L.push('');
  L.push('## 2. Mapa HTML → Akuri-OMA');
  L.push('');
  L.push('| Sección | Tag origen | Título | Componentes DS | Modelo |');
  L.push('|---|---|---|---|---|');
  for (const s of plan.sections) {
    L.push(`| \`${s.id}\` | \`<${s.tag}>\` | ${s.heading || '—'} | ${s.dsComponents.join(', ')} | ${s.dataModel ?? '—'} |`);
  }
  L.push('');
  L.push('## 3. Anatomía de salida');
  L.push('');
  L.push('```');
  L.push(`${plan.page.name}/`);
  L.push(`  ${plan.page.name}.page.ts                          orquestador (OnPush, providers, pageMetadata)`);
  L.push(`  integrators/${plan.page.name}.universal.integrator.ts`);
  L.push(`  sections/${plan.page.name}-<id>.section.ts (+ index.ts)`);
  L.push(`  business/state/${plan.page.name}.state.service.ts`);
  L.push(`  business/data/${plan.page.name}.data.service.ts    mock ⇄ api-sdk`);
  L.push(`  business/models/${plan.page.name}.model.ts`);
  L.push(`  i18n/{es,en}.json`);
  L.push(`  docs/{info,proposal,originals,audits,reports}/`);
  L.push('```');
  L.push('');
  L.push('## 4. Data');
  L.push('');
  L.push(`- Modelos: ${plan.models.map(m => `\`${m.name}\``).join(', ') || '—'}`);
  L.push('- El data service expone `useMock = true`; al pasar a `false` llama al api-sdk.');
  L.push('');
  L.push('## 5. Avisos');
  L.push('');
  if (plan.warnings.length) for (const w of plan.warnings) L.push(`- ${w}`);
  else L.push('- Sin avisos.');
  L.push('');
  L.push('## 6. Verificación');
  L.push('');
  L.push('- Gate: `angular-akuri-oma-page` ÁREA A (structure) + ÁREA B (design), 0 FAIL / 0 WARN.');
  L.push('- El plan es el contrato: `docs/proposal/integration.plan.json`.');
  L.push('');
  return L.join('\n');
}
