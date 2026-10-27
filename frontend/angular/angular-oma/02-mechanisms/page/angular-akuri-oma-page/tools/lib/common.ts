/**
 * lib/common.ts — shared helpers for the deterministic angular-akuri-oma-page tools.
 * Imports ONLY fs/path/regex (no Angular, no HTTP) so it compiles with plain node/tsc.
 * Mirrors the proven invesnetwork 00-audit lib/common.ts.
 */
import * as fs from 'fs';
import * as path from 'path';

export type Verdict = 'PASS' | 'FAIL' | 'WARN' | 'INFO';

export class Reporter {
  failed = 0;
  warns = 0;
  constructor(public tool: string, public page: string, public domain: string) {}
  add(v: Verdict, message: string, file?: string, line?: number) {
    const loc = file ? ` @ ${file}${line ? ':' + line : ''}` : '';
    console.log(`${v}: [${this.tool}/${this.domain}] (${this.page})${message}${loc}`);
    if (v === 'FAIL') this.failed++;
    if (v === 'WARN') this.warns++;
  }
  pass(message: string, file?: string) { this.add('PASS', message, file); }
  fail(message: string, file?: string, line?: number) { this.add('FAIL', message, file, line); }
  warn(message: string, file?: string, line?: number) { this.add('WARN', message, file, line); }
  info(message: string, file?: string) { this.add('INFO', message, file); }
}

export function findLine(content: string, re: RegExp): number | undefined {
  const m = re.exec(content);
  if (!m) return undefined;
  return content.slice(0, m.index).split('\n').length;
}

export function read(rel: string): string {
  try { return fs.readFileSync(rel, 'utf8'); } catch { return ''; }
}

export function walk(dir: string, extensions: string[]): string[] {
  const out: string[] = [];
  if (!fs.existsSync(dir)) return out;
  const SKIP = new Set(['node_modules', 'dist', 'build', '.git', 'docs']);
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory() && SKIP.has(e.name)) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(full, extensions));
    else if (extensions.some(x => e.name.endsWith(x))) out.push(full);
  }
  return out;
}

/** Loads ds.contract.json: first from the mechanism's own tools/03-audit-design/ (the contract
 *  lives here, not in the audited frontend), then climbing up the tree from startDir. */
export function loadDsContract(startDir: string): any {
  const mechContract = path.join(__dirname, '..', '03-audit-design', 'ds.contract.json');
  if (fs.existsSync(mechContract)) return JSON.parse(fs.readFileSync(mechContract, 'utf8'));

  let dir = startDir;
  for (let i = 0; i < 12; i++) {
    const c = path.join(dir, '03-audit-design', 'ds.contract.json');
    if (fs.existsSync(c)) return JSON.parse(fs.readFileSync(c, 'utf8'));
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  throw new Error('ds.contract.json not found (mechanism tools/03-audit-design/ nor climbing from ' + startDir + ')');
}

export interface PageFile { rel: string; content: string }
export interface PageFiles {
  name: string;
  root: string;
  page: PageFile | null;
  integrators: PageFile[];
  sections: PageFile[];
  ui: PageFile[];
  business: PageFile[];
  routes: PageFile[];
  i18n: Record<string, string>;
  moduleRoot: string;
}

export function loadPage(pageRoot: string): PageFiles {
  const name = path.basename(pageRoot);
  const moduleRoot = path.dirname(path.dirname(pageRoot));
  const pfx = (p: string): PageFile => ({ rel: p, content: read(p) });
  const integrators: PageFile[] = [];
  const sections: PageFile[] = [];
  const ui: PageFile[] = [];
  const business: PageFile[] = [];
  let page: PageFile | null = null;
  for (const f of walk(pageRoot, ['.ts'])) {
    if (/\.integrator\.ts$/.test(f)) integrators.push(pfx(f));
    else if (/\/sections\//.test(f)) sections.push(pfx(f));
    else if (/\/business\//.test(f)) business.push(pfx(f));
    else if (path.basename(f) === name + '.page.ts' || path.basename(f) === name + '.layout.ts') page = pfx(f);
    else ui.push(pfx(f));
  }
  const i18n: Record<string, string> = {};
  for (const f of walk(pageRoot, ['.json'])) {
    try { flattenKeys(JSON.parse(read(f)), '', i18n); } catch { /* noop */ }
  }
  const routes = walk(moduleRoot, ['.routes.ts']).map(pfx);
  return { name, root: pageRoot, page, integrators, sections, ui, business, routes, i18n, moduleRoot };
}

function flattenKeys(o: any, prefix: string, out: Record<string, string>) {
  if (!o || typeof o !== 'object') return;
  for (const k of Object.keys(o)) {
    const p = prefix ? prefix + '.' + k : k;
    if (typeof o[k] === 'string') out[p] = o[k];
    else flattenKeys(o[k], p, out);
  }
}

export function universalIntegrator(pf: PageFiles): PageFile | null {
  return pf.integrators.find(i => /universal\.integrator\.ts/.test(i.rel)) ?? pf.integrators[0] ?? null;
}

/** Returns every page template: inline `template:` blocks from .ts plus raw .html files
 *  walked from pageRoot (specs excluded). Shared by all template-scanning checks. */
export function collectTemplates(pf: PageFiles): string {
  const out: string[] = [];
  for (const f of walk(pf.root, ['.html', '.ts'])) {
    const b = path.basename(f);
    if (b.endsWith('.spec.ts')) continue;
    if (f.includes('/docs/') || f.includes('\\docs\\')) continue;
    const c = read(f);
    if (path.extname(f) === '.ts') {
      out.push(...Array.from(c.matchAll(/template:\s*`([\s\S]*?)`/g)).map(m => m[1]));
    } else {
      out.push(c);
    }
  }
  return out.join('\n');
}

export interface ContainerNode { role: string; depth: number; line: number }

/** Parses the ds-container NESTING from the joined templates using a tag stack.
 *  Returns every ds-container element flattened with its level (kind), depth
 *  (0 = page) and the src line where it opens. Self-closing and normal elements
 *  both supported. The level is read from the canonical `kind` attribute; the
 *  legacy `role` attribute is accepted as a fallback. */
export function containerTree(templates: string): ContainerNode[] {
  const nodes: ContainerNode[] = [];
  let depth = 0;
  const tokenRe = /<(\/?)\s*ds-container\b([^>]*?)(\/?)>/g;
  let m: RegExpExecArray | null;
  while ((m = tokenRe.exec(templates))) {
    const close = m[1] === '/';
    const attrs = m[2];
    const selfClose = m[3] === '/';
    const kindMatch = attrs.match(/kind\s*=\s*['"]([a-zA-Z0-9-]+)['"]/)
      ?? attrs.match(/role\s*=\s*['"]([a-zA-Z0-9-]+)['"]/);
    const line = 1 + (templates.slice(0, m.index).match(/\n/g)?.length ?? 0);
    if (close) {
      depth = Math.max(0, depth - 1);
    } else {
      nodes.push({ role: kindMatch?.[1] ?? '', depth, line });
      if (!selfClose) depth++;
    }
  }
  return nodes;
}

/** Exact ds-container subtree extraction: returns the element block (outer tags included)
 *  for the FIRST ds-container matching the role rest, or null. Use for partial templates
 *  where only one container family exists. */
export function subtreeForRole(templates: string, tag: string, rest: string): string | null {
  const re = new RegExp(`<${tag}[^>]*${rest}`, 'm');
  const start = templates.search(re);
  if (start === -1) return null;
  const blockRe = /<(\/?)\s*ds-container\b[^>]*(\/?)>/g;
  blockRe.lastIndex = start;
  let depth = 0;
  let end = -1;
  let m: RegExpExecArray | null;
  while ((m = blockRe.exec(templates))) {
    if (m[1] === '/') {
      depth--;
      if (depth === 0) { end = blockRe.lastIndex; break; }
    } else {
      if (m[2] !== '/') depth++;
    }
  }
  if (end === -1) return null;
  return templates.slice(start, end);
}

export function usage(tool: string, extras = '') {
  console.error(`USAGE: ts-node ${tool}.ts <pageRoot> [--module=<m>]${extras}`);
  process.exit(2);
}