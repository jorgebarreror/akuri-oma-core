#!/usr/bin/env ts-node
/**
 * lib: source — FASE 1 of the `existing-page` route.
 * en: Reads an ALREADY EXISTING Angular page (an un-well-built one), extracts its inline
 *     template, its @akuri-page header and its business bindings, then splits the template
 *     into CANONICAL areas/sections while preserving the markup VERBATIM (control flow
 *     included) so nothing key is lost when the page is normalized.
 *     Regex/stack based, no external deps.
 * es: Lee una página Angular ya existente (mal construida), extrae su template inline, su
 *     cabecera @akuri-page y sus enlaces de negocio, y parte el template en áreas/secciones
 *     canónicas preservando el marcado VERBATIM (control de flujo incluido).
 * USAGE: imported by analyze-source.ts / build-html-page.ts — never run directly.
 */
import * as fs from 'fs';
import * as path from 'path';
import { PlanLayer, SourceInventory } from '../../tools/lib/common';
import { slug, stripTags } from './analyze';

// ---------------------------------------------------------------------------
// Read the source page
// ---------------------------------------------------------------------------
export interface SourcePage {
  file: string;
  raw: string;
  /** The inline `template: \`...\`` literal, backticks removed, control flow intact. */
  template: string;
  /** The `@akuri-page` doc block as key/value pairs. */
  header: Record<string, string>;
  /** Existing state service class — the output must KEEP it, never regenerate it. */
  stateService: string;
  /** Every class imported from the page's own `business/` folder, with its specifier. */
  businessImports: { name: string; from: string }[];
  /** `ds-*` components the source already uses. */
  dsComponents: string[];
}

const LAYOUT_TAGS = ['header', 'nav', 'aside', 'footer'];
const LAYOUT_AREAS = new Set([...LAYOUT_TAGS, 'header', 'nav', 'aside', 'footer']);
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr', 'ds-icon']);

/** Extracts the inline template literal (handles \` escapes; ${} kept verbatim). */
function readTemplateLiteral(src: string): string {
  const m = /\btemplate:\s*`/.exec(src);
  if (!m) return '';
  let i = m.index + m[0].length;
  let out = '';
  for (; i < src.length; i++) {
    const c = src[i];
    if (c === '\\' && i + 1 < src.length) { out += c + src[i + 1]; i++; continue; }
    if (c === '`') break;
    out += c;
  }
  return out;
}

/** Parses the `/** @akuri-page ... *\/` doc block into key/value pairs. */
function readHeader(src: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const b of src.matchAll(/\/\*\*([\s\S]*?)\*\//g)) {
    if (!b[1].includes('@akuri-page')) continue;
    for (const line of b[1].split('\n')) {
      const m = /^\s*([a-zA-Z][\w-]*):\s*(.+?)\s*$/.exec(line);
      if (m && m[1] !== '@akuri-page') out[m[1]] = m[2];
    }
  }
  return out;
}

export function readSourcePage(file: string): SourcePage {
  const raw = fs.readFileSync(file, 'utf8');
  const template = readTemplateLiteral(raw);

  // class imported from the page's own ./business/** folder
  const businessImports: { name: string; from: string }[] = [];
  let stateService = '';
  for (const m of raw.matchAll(/import\s*\{([^}]*)\}\s*from\s*'([^']*)'/g)) {
    const from = m[2];
    if (!/^\.{1,2}\//.test(from) || !/business\//.test(from)) continue;
    for (const c of m[1].split(',')) {
      const name = c.trim().split(/\s+as\s+/)[0].trim();
      if (!name) continue;
      businessImports.push({ name, from });
      if (/StateService$/.test(name) && !stateService) stateService = name;
    }
  }
  // fallback: the class provided by the component
  if (!stateService) {
    const p = /providers:\s*\[([^\]]*)\]/.exec(raw);
    const prov = p ? p[1] : '';
    const s = prov.match(/([A-Za-z0-9_]+StateService)/);
    stateService = s ? s[1] : '';
  }

  const dsComponents = [...new Set([...template.matchAll(/<(ds-[a-z0-9-]+)/g)].map((m) => m[1]))].sort();

  return { file, raw, template, header: readHeader(raw), stateService, businessImports, dsComponents };
}

// ---------------------------------------------------------------------------
// Control flow protection — `@if (…) { … }` / `@for (…) { … }` become real nodes so a
// block wrapped in a guard is captured WITH its guard, then restored on write.
// ---------------------------------------------------------------------------
const CF_TAGS = new Set(['if', 'for', 'else', 'empty', 'let', 'switch', 'case', 'default']);

/** Brace matcher that ignores braces inside '…', "…" and `…` literals. */
function matchBrace(src: string, open: number): number {
  let depth = 0;
  for (let i = open; i < src.length; i++) {
    const c = src[i];
    if (c === "'" || c === '"' || c === '`') {
      const q = c; i++;
      for (; i < src.length; i++) { if (src[i] === '\\') { i++; continue; } if (src[i] === q) break; }
      continue;
    }
    if (c === '{') depth++;
    else if (c === '}') { depth--; if (depth === 0) return i; }
  }
  return -1;
}

interface CfRange { openStart: number; openEnd: number; closeStart: number; closeEnd: number; kind: string; expr: string; }
/** Inner ranges of every control-flow block, outermost first. */
export function controlFlowRanges(tpl: string): CfRange[] {
  const ranges: CfRange[] = [];
  const re = /@(if|for|else|empty|switch|case|default|let)\b/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(tpl))) {
    let kind = m[1];
    if (!CF_TAGS.has(kind)) continue;
    let i = re.lastIndex;
    const skipWs = (): void => { while (i < tpl.length && /\s/.test(tpl[i])) i++; };
    skipWs();
    // `@else if (…)` — the keyword after `@else` carries its own expression.
    if (kind === 'else' && tpl.startsWith('if', i) && /[\s(]/.test(tpl[i + 2] ?? '')) {
      kind = 'else-if';
      i += 2;
      skipWs();
    }
    let expr = '';
    if (tpl[i] === '(') {
      const close = matchParen(tpl, i);
      if (close < 0) continue;
      expr = tpl.slice(i + 1, close);
      i = close + 1;
      skipWs();
    }
    if (tpl[i] !== '{') continue;
    const close = matchBrace(tpl, i);
    if (close < 0) continue;
    ranges.push({ openStart: m.index, openEnd: i + 1, closeStart: close, closeEnd: close + 1, kind, expr });
    re.lastIndex = i + 1;
  }
  return ranges;
}
function matchParen(src: string, open: number): number {
  let depth = 0;
  for (let i = open; i < src.length; i++) {
    const c = src[i];
    if (c === "'" || c === '"' || c === '`') {
      const q = c; i++;
      for (; i < src.length; i++) { if (src[i] === '\\') { i++; continue; } if (src[i] === q) break; }
      continue;
    }
    if (c === '(') depth++;
    else if (c === ')') { depth--; if (depth === 0) return i; }
  }
  return -1;
}

const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const unesc = (s: string): string => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

/** `@if (x) {` → `<x-cf-N data-k="if" data-e="x">`; the matching `}` → `</x-cf-N>`.
 *  Emitted as an event walk over the ORIGINAL offsets, so nested ranges never see stale
 *  positions: an opener is replaced in place and its closer is emitted after the `}`. */
export function protectControlFlow(tpl: string): string {
  const ranges = controlFlowRanges(tpl);
  if (!ranges.length) return tpl;
  const events: { at: number; order: number; idx: number }[] = [];
  ranges.forEach((r, i) => {
    events.push({ at: r.openStart, order: 1, idx: i });
    events.push({ at: r.closeStart, order: 0, idx: i });
  });
  events.sort((a, b) => a.at - b.at || a.order - b.order);
  const openTag = (i: number): string =>
    `<x-cf-${i} data-k="${ranges[i].kind}"${ranges[i].expr ? ` data-e="${esc(ranges[i].expr)}"` : ''}>`;
  let out = '';
  let pos = 0;
  for (const e of events) {
    if (e.at < pos) continue;
    out += tpl.slice(pos, e.at);
    if (e.order === 1) { out += openTag(e.idx); pos = ranges[e.idx].openEnd; }
    else { out += `</x-cf-${e.idx}>`; pos = ranges[e.idx].closeEnd; }
  }
  return out + tpl.slice(pos);
}

/** Restores every `<x-cf-N …>` / `</x-cf-N>` produced by protectControlFlow. */
export function restoreControlFlow(html: string): string {
  const out = html.replace(/<x-cf-(\d+)\s+data-k="([^"]+)"(?:\s+data-e="([^"]*)")?\s*>/g,
    (_m, _i, kind: string, expr?: string) => {
      const kw = kind === 'else-if' ? 'else if' : kind;
      return expr ? `@${kw} (${unesc(expr)}) {` : `@${kw} {`;
    });
  return out.replace(/<\/x-cf-\d+>/g, '}');
}

// ---------------------------------------------------------------------------
// Template tree
// ---------------------------------------------------------------------------
export interface Node {
  tag: string;
  attrs: string;
  /** Index of `<tag`. */
  start: number;
  /** Index just after `>` of the opening tag. */
  openEnd: number;
  /** Index of `</tag` (== openEnd when the source never closed it). */
  end: number;
  /** Index just after `</tag>` (== end for unclosed/void nodes). */
  closeEnd: number;
  children: Node[];
}

function parseTree(html: string): Node[] {
  const roots: Node[] = [];
  const stack: Node[] = [];
  const re = /<(\/?)\s*([a-zA-Z][a-zA-Z0-9-]*)([^>]*?)(\/?)>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const closing = m[1] === '/';
    const tag = m[2].toLowerCase();
    const attrs = m[3] || '';
    const selfClose = m[4] === '/';
    if (closing) {
      let idx = -1;
      for (let i = stack.length - 1; i >= 0; i--) if (stack[i].tag === tag) { idx = i; break; }
      if (idx < 0) continue;
      const node = stack[idx];
      node.end = m.index;
      node.closeEnd = re.lastIndex;
      stack.length = idx;
      if (!stack.length) roots.push(node);
      continue;
    }
    const node: Node = { tag, attrs, start: m.index, openEnd: re.lastIndex, end: re.lastIndex, closeEnd: re.lastIndex, children: [] };
    if (stack.length) stack[stack.length - 1].children.push(node);
    if (!VOID.has(tag) && !selfClose) stack.push(node);
    else { if (!stack.length) roots.push(node); }
  }
  // unclosed nodes (malformed source): close them at the end
  while (stack.length) {
    const node = stack.pop() as Node;
    node.end = html.length;
    node.closeEnd = html.length;
    if (!stack.length) roots.push(node);
  }
  return roots;
}

const attrOf = (attrs: string, name: string): string | undefined => {
  const m = attrs.match(new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return m ? (m[1] ?? m[2] ?? m[3]) : undefined;
};

function walk(n: Node, fn: (n: Node) => void): void { fn(n); n.children.forEach(c => walk(c, fn)); }
/** Inner markup — everything between `<tag>` and `</tag>`. */
function innerOf(html: string, n: Node): string { return html.slice(n.openEnd, Math.max(n.openEnd, n.end)); }
/** Outer markup — the whole element, closing tag included. */
function outerOf(html: string, n: Node): string { return html.slice(n.start, Math.max(n.start, n.closeEnd)); }

// ---------------------------------------------------------------------------
// Split: areas → sections (markup preserved verbatim)
// ---------------------------------------------------------------------------
export interface SourceBlock {
  id: string;
  area: string;
  layer: PlanLayer;
  /** Verbatim markup of the block (control flow restored). */
  html: string;
  tag: string;
  classes: string;
  /** Span of the block inside the PROTECTED template (for renderSlotHost). */
  span: { start: number; openEnd: number; innerEnd: number; end: number };
  /** The element survives in the host (slot goes INSIDE it) — named section containers. */
  keep: boolean;
}
export interface SourceArea { name: string; layer: PlanLayer; area: string; classes: string; }

/** Descends a single-child wrapper chain (`<div class="max-w-7xl …">`). */
function descend(n: Node): Node {
  let cur = n;
  while (cur.children.length === 1 && cur.children[0].children.length > 0) cur = cur.children[0];
  return cur;
}

/** A `ds-container` that only holds other `ds-container`s is structure, not content:
 *  expand it so the sections it groups become the blocks (rows/wrappers). */
function expand(n: Node): Node[] {
  const kids = n.children;
  if (n.tag !== 'ds-container' || !kids.length) return [n];
  if (!kids.every(k => k.tag === 'ds-container')) return [n];
  return kids.flatMap(expand);
}

function blockId(html: string, n: Node, idx: number, area: string): string {
  const name = attrOf(n.attrs, 'name') || attrOf(n.attrs, 'id') || '';
  const heading = stripTags((innerOf(html, n).match(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/i) || [])[1] || '');
  return slug(name || heading || `${area}-${idx + 1}`);
}

export function splitSource(template: string): { areas: SourceArea[]; blocks: SourceBlock[] } {
  const prot = protectControlFlow(template);
  const roots = parseTree(prot);
  const areas: SourceArea[] = [];
  const blocks: SourceBlock[] = [];

  // area candidates: ds-container(kind=area) or a shell tag, outermost first
  const candidates: Node[] = [];
  walk(roots[0] ?? ({ tag: 'root', attrs: '', start: 0, openEnd: 0, end: prot.length, closeEnd: prot.length, children: roots } as Node), (n) => {
    if (n.tag === 'ds-container' && attrOf(n.attrs, 'kind') === 'area') candidates.push(n);
    else if (LAYOUT_TAGS.includes(n.tag) && !candidates.some(c => c.start < n.start && c.closeEnd >= n.closeEnd)) candidates.push(n);
  });

  const root: Node = { tag: 'root', attrs: '', start: 0, openEnd: 0, end: prot.length, closeEnd: prot.length, children: roots };
  const pushAreaBlocks = (areaNode: Node | null, areaName: string, layer: PlanLayer, areaId: string): void => {
    const host = areaNode ? descend(areaNode) : descend(root);
    areas.push({ name: areaName, layer, area: areaId, classes: attrOf(areaNode?.attrs ?? '', 'class') || '' });

    // `@if … @else if … @else` and `@for … @empty` are a SINGLE chain: a section is one
    // template, so a bare `@else` (no `@if` in its template) would not compile. Chain
    // continuations are folded into the node that opened the chain.
    const chain = host.children.flatMap(expand).reduce<Node[]>((acc, c) => {
      const k = attrOf(c.attrs, 'data-k');
      const cont = k === 'else' || k === 'else-if' || k === 'empty';
      const prev = acc[acc.length - 1];
      if (cont && prev && prev.start <= c.start) { prev.end = c.end; prev.closeEnd = c.closeEnd; return acc; }
      acc.push(c);
      return acc;
    }, []);

    chain.forEach((child, i) => {
      const isNamedSection = child.tag === 'ds-container' && attrOf(child.attrs, 'kind') === 'section';
      const id = blockId(prot, child, i, areaId);
      // A named ds-container carries layout (classes/bindings) on the SLOT itself: the
      // integrator only renders `<div app-…-section>`, so those attrs move to a wrapper.
      const inner = isNamedSection ? innerOf(prot, child) : outerOf(prot, child);
      blocks.push({
        id, area: areaId, layer, html: restoreControlFlow(inner), tag: child.tag,
        classes: attrOf(child.attrs, 'class') || '',
        span: { start: child.start, openEnd: child.openEnd, innerEnd: child.end, end: child.closeEnd },
        keep: isNamedSection,
      });
    });
  };

  if (candidates.length) {
    for (const a of candidates) {
      const isShellTag = LAYOUT_TAGS.includes(a.tag);
      const name = (isShellTag ? a.tag : attrOf(a.attrs, 'name') || a.tag);
      const layer: PlanLayer = LAYOUT_AREAS.has(name) ? 'layout' : 'page';
      pushAreaBlocks(a, name, layer, slug(name));
    }
  } else {
    pushAreaBlocks(null, 'body', 'page', 'body');
  }

  // ids must be unique across the page
  const seen = new Map<string, number>();
  for (const b of blocks) {
    const n = seen.get(b.id) || 0;
    seen.set(b.id, n + 1);
    if (n) b.id = slug(`${b.id}-${n + 1}`);
  }
  return { areas, blocks };
}

/**
 * Route `existing-page`: the host template IS the source template — every preserved block is
 * swapped for its slot, so wrappers, rows, styles and control flow stay byte-identical.
 * Named section containers survive (the slot goes inside them); a bare control-flow chain is
 * replaced whole, because its guards already live inside the section.
 */
export function renderSlotHost(template: string, blocks: SourceBlock[], slotOf: (id: string) => string): string {
  const prot = protectControlFlow(template);
  let out = prot;
  for (const b of [...blocks].sort((a, b) => b.span.start - a.span.start)) {
    const replacement = b.keep
      ? prot.slice(b.span.start, b.span.openEnd) + slotOf(b.id) + prot.slice(b.span.innerEnd, b.span.end)
      : slotOf(b.id);
    out = out.slice(0, b.span.start) + replacement + out.slice(b.span.end);
  }
  return restoreControlFlow(out);
}

/**
 * Semantic HTML for the analyzer: every preserved block becomes ONE STRUCT element that
 * carries its id (flat — no nesting, so analyzeHtml() keeps all of them), and layout
 * blocks take their shell tag so the analyzer derives the same LAYER/AREA the split did.
 */
export function renderExtracted(title: string, lang: string, areas: SourceArea[], blocks: SourceBlock[]): string {
  const lines: string[] = [`<html lang="${lang}">`, `<head><title>${esc(title)}</title></head>`, '<body>'];
  for (const a of areas) lines.push(`<!-- area: ${a.name} (${a.layer}) -->`);
  for (const b of blocks) {
    const tag = b.layer === 'layout' && LAYOUT_AREAS.has(b.area) ? b.area : 'section';
    lines.push(`<${tag} id="${b.id}">${b.html}</${tag}>`);
  }
  lines.push('</body>', '</html>');
  return lines.join('\n');
}

// ---------------------------------------------------------------------------
// Inventory — the key elements the normalization must not lose
// ---------------------------------------------------------------------------
/** Visible text fragments of a markup blob — the elements a normalization must not lose. */
export const textsOf = (html: string): string[] =>
  [...new Set(
    html.split(/<[^>]*>/g)
      .map(t => stripTags(t))
      .filter(t => t.length >= 3 && !/^[{}()[\];,]+$/.test(t)),
  )].slice(0, 300);

export function buildInventory(page: SourcePage, areas: SourceArea[], blocks: SourceBlock[], sections: SourceInventory['sections']): SourceInventory {
  const tpl = page.template;
  const texts = textsOf(tpl);
  return {
    generatedBy: 'analyze-source',
    sourceFile: page.file,
    header: page.header,
    stateService: page.stateService,
    businessImports: page.businessImports,
    i18nKeys: [...new Set([...tpl.matchAll(/'([^']+)'\s*\|\s*transloco/g)].map(m => m[1]))],
    ids: [...new Set([...tpl.matchAll(/\bid\s*=\s*"([^"]+)"/g)].map(m => m[1]))],
    handlers: [...new Set([...tpl.matchAll(/\(([a-z]+)\)\s*=\s*"([^"]+)"/g)].map(m => `${m[1]}="${m[2]}"`))],
    stateMembers: [...new Set([...tpl.matchAll(/\bstate\.([a-zA-Z_]\w*)/g)].map(m => m[1]))].sort(),
    texts,
    dsComponents: page.dsComponents,
    areas: areas.map(a => ({ name: a.name, layer: a.layer, classes: a.classes })),
    sections,
  };
}

// ---------------------------------------------------------------------------
// Class members — the page's own computed/methods that SECTION templates still need
// (`activeGroup()`, `stagePct(…)`): they are copied VERBATIM next to the section's own
// `state` injection, so the preserved markup keeps compiling untouched.
// ---------------------------------------------------------------------------
const MEMBER_RE = /^[ \t]*(?:@\w+[ \t]+)?(?:public |private |protected |readonly |static |abstract |override |get |set )*(\w+)[ \t]*(\(|=|:|<)/gm;

function skipString(src: string, i: number): number {
  const q = src[i];
  for (let j = i + 1; j < src.length; j++) {
    if (src[j] === '\\') { j++; continue; }
    if (src[j] === q) return j;
  }
  return src.length;
}

/** Depth of (){}[] at `idx`, ignoring strings and comments. */
function depthAt(src: string, idx: number): number {
  let depth = 0;
  for (let i = 0; i < idx; i++) {
    const c = src[i];
    if (c === "'" || c === '"' || c === '`') { i = skipString(src, i); continue; }
    if (c === '/' && src[i + 1] === '/') { const e = src.indexOf('\n', i); if (e < 0) break; i = e; continue; }
    if (c === '/' && src[i + 1] === '*') { const e = src.indexOf('*/', i); if (e < 0) break; i = e + 1; continue; }
    if (c === '{' || c === '(' || c === '[') depth++;
    else if (c === '}' || c === ')' || c === ']') depth--;
  }
  return depth;
}

/** End offset of the statement starting at `start` (field `;`, method `}` …). */
function statementEnd(src: string, start: number): number {
  let depth = 0;
  for (let i = start; i < src.length; i++) {
    const c = src[i];
    if (c === "'" || c === '"' || c === '`') { i = skipString(src, i); continue; }
    if (c === '/' && src[i + 1] === '/') { const e = src.indexOf('\n', i); if (e < 0) break; i = e; continue; }
    if (c === '/' && src[i + 1] === '*') { const e = src.indexOf('*/', i); if (e < 0) break; i = e + 1; continue; }
    if (c === '{' || c === '(' || c === '[') depth++;
    else if (c === '}' || c === ')' || c === ']') {
      depth--;
      if (depth === 0 && c === '}') {
        let j = i + 1;
        while (j < src.length && /[\s;]/.test(src[j])) j++;
        return j;
      }
    } else if (c === ';' && depth === 0) return i + 1;
  }
  return src.length;
}

/** Names declared in the page class (fields, computeds, methods, getters). */
export function classMemberNames(src: string): string[] {
  const open = /export\s+class\s+\w+[^{]*\{/.exec(src);
  if (!open) return [];
  const start = open.index + open[0].length;
  const out: string[] = [];
  for (const m of src.slice(start).matchAll(MEMBER_RE)) {
    const at = start + m.index;
    if (depthAt(src, at) !== 1) continue;
    if (!out.includes(m[1])) out.push(m[1]);
  }
  return out;
}

/** Full declaration of one class member, or null when it is not declared / is injected. */
export function extractMember(src: string, name: string): string | null {
  const open = /export\s+class\s+\w+[^{]*\{/.exec(src);
  if (!open) return null;
  const start = open.index + open[0].length;
  const re = new RegExp(MEMBER_RE.source.replace('(\\w+)', `(${name})`), 'm');
  const body = src.slice(start);
  const m = re.exec(body);
  if (!m) return null;
  const at = start + m.index;
  if (depthAt(src, at) !== 1) return null;
  return src.slice(at, statementEnd(src, at)).trimEnd();
}

/**
 * Members of the page class that `html` references (and whatever those reference),
 * excluding injected deps — a section injects its own `state`.
 */
export function membersUsedIn(html: string, pageSource: string): string[] {
  const all = classMemberNames(pageSource);
  const declaredIn = new Map(all.map(n => [n, extractMember(pageSource, n) as string | null]));
  const picked: string[] = [];
  const queue = all.filter(n => new RegExp(`\\b${n}\\b`).test(html));
  while (queue.length) {
    const n = queue.shift() as string;
    if (picked.includes(n)) continue;
    const decl = declaredIn.get(n) ?? null;
    if (!decl || /=\s*inject\(/.test(decl)) continue;
    picked.push(n);
    for (const other of all) {
      if (picked.includes(other) || queue.includes(other)) continue;
      const odecl = declaredIn.get(other) ?? '';
      if (odecl && /=\s*inject\(/.test(odecl)) continue;
      if (new RegExp(`\\b${other}\\b`).test(decl)) queue.push(other);
    }
  }
  return picked;
}

export const sourceDir = (pageDir: string): string => path.join(pageDir, 'docs', 'source');
export const sectionsDir = (pageDir: string): string => path.join(sourceDir(pageDir), 'sections');
export const inventoryPath = (pageDir: string): string => path.join(pageDir, 'docs', 'proposal', 'source.inventory.json');
