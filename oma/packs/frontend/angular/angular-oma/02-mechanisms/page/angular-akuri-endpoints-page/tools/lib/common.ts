/**
 * lib/common.ts — shared helpers for the deterministic angular-akuri-endpoints-page tools.
 * Imports ONLY fs/path (no Angular, no HTTP) so it compiles with plain node/tsc.
 * Mirrors the proven angular-akuri-oma-page lib/common.ts, adapted to Stage-1 endpoint
 * evaluation: a page owns a data-service layer (business/state + business/data) that
 * declares the endpoints its route consumes; the tools audit that contract and run
 * Stage-1 functional evaluation against the live backend/swagger — NO graphical UI.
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

export function read(rel: string): string {
  try { return fs.readFileSync(rel, 'utf8'); } catch { return ''; }
}

export function walk(dir: string, extensions: string[]): string[] {
  const out: string[] = [];
  let entries: fs.Dirent[];
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); }
  catch { return out; } // unreadable dir (e.g. /tmp/snap-private-tmp) → skip
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(full, extensions));
    else if (extensions.some(x => e.name.endsWith(x))) out.push(full);
  }
  return out;
}

export interface PageFile { rel: string; content: string }
export interface PageFiles {
  name: string;
  root: string;
  page: PageFile | null;
  state: PageFile[];
  data: PageFile[];
  business: PageFile[];
  sections: PageFile[];
  routes: PageFile[];
  i18n: Record<string, string>;
  moduleRoot: string;
}

export function loadPage(pageRoot: string): PageFiles {
  const name = path.basename(pageRoot);
  const moduleRoot = path.dirname(path.dirname(pageRoot));
  const pfx = (p: string): PageFile => ({ rel: p, content: read(p) });
  const data: PageFile[] = [];
  const state: PageFile[] = [];
  const business: PageFile[] = [];
  const sections: PageFile[] = [];
  let page: PageFile | null = null;
  for (const f of walk(pageRoot, ['.ts'])) {
    if (/[/\\]business[/\\]data[/\\]/.test(f)) data.push(pfx(f));
    else if (/[/\\]business[/\\]state[/\\]/.test(f)) state.push(pfx(f));
    else if (/[/\\]business[/\\]/.test(f)) business.push(pfx(f));
    else if (/[/\\]sections[/\\]/.test(f)) sections.push(pfx(f));
    else if (path.basename(f) === name + '.page.ts' || path.basename(f) === name + '.layout.ts') page = pfx(f);
  }
  const i18n: Record<string, string> = {};
  for (const f of walk(pageRoot, ['.json'])) {
    try { flattenKeys(JSON.parse(read(f)), '', i18n); } catch { /* noop */ }
  }
  const routes = walk(moduleRoot, ['.routes.ts']).map(pfx);
  return { name, root: pageRoot, page, data, state, business, sections, routes, i18n, moduleRoot };
}

function flattenKeys(o: any, prefix: string, out: Record<string, string>) {
  if (!o || typeof o !== 'object') return;
  for (const k of Object.keys(o)) {
    const p = prefix ? prefix + '.' + k : k;
    if (typeof o[k] === 'string') out[p] = o[k];
    else flattenKeys(o[k], p, out);
  }
}

/** Returns the page data-services (business/data/*.ts). Stage-1 audits these for endpoint contracts. */
export function dataServices(pf: PageFiles): PageFile[] {
  return pf.data;
}

/** Canonical report site: docs/reports/report-<ts>/ — DIFFERENT from the structural docs/audits/
 *  of angular-akuri-oma-page (reports in a distinct folder, same docs tree). */
export function reportsDir(pageRoot: string): string {
  return path.join(pageRoot, 'docs', 'reports');
}

export interface EndpointHit { method: string; path: string; file?: string; line?: number }

/** Declared endpoint contract for a page:
 *  - If docs/testing/endpoints/expectations.json exists it is the AUTHORITATIVE contract
 *    (used when the page consumes endpoints through an api-sdk: the real HTTP calls live in
 *    the sdk, not under <pageRoot>, so a static scan of the page folder finds nothing).
 *  - Otherwise fall back to scanEndpoints on the page data-services.
 *  Each expectations entry: { method, path, status?, body?, desc? }. */
export function declaredEndpoints(pf: PageFiles): (EndpointHit & { status?: number; body?: unknown; desc?: string })[] {
  const expFile = path.join(pf.root, 'docs', 'testing', 'endpoints', 'expectations.json');
  if (fs.existsSync(expFile)) {
    try {
      const arr = JSON.parse(fs.readFileSync(expFile, 'utf8'));
      if (Array.isArray(arr) && arr.length) {
        return arr.map(e => ({
          method: String(e?.method ?? '').toUpperCase(),
          path: String(e?.path ?? ''),
          status: e?.status != null ? Number(e.status) : undefined,
          body: e?.body,
          desc: e?.desc,
        }));
      }
    } catch { /* malformed → fall through to scan */ }
  }
  return scanEndpoints(pf);
}

/** Deterministic scan of declared http calls in the page data-services. Supports the api-sdk
 *  style, HttpClient style (`this.http.<verb>(url)`), and fetch style (`fetch('/path' [,{method}])`)
 *  with multi-line options (method may live a few lines below the fetch( call). */
export function scanEndpoints(pf: PageFiles): EndpointHit[] {
  const hits: EndpointHit[] = [];
  for (const ds of dataServices(pf)) {
    const lines = ds.content.split('\n');
    lines.forEach((ln, idx) => {
      const lineNo = idx + 1;
      const f = /fetch\s*\(\s*[`'"]([^`'"]+)[`'"]/.exec(ln);
      if (f) {
        // method may appear on a later line inside the options object (up to 8 lines ahead)
        let method = 'get';
        for (let k = idx; k < Math.min(idx + 8, lines.length); k++) {
          const m = /method\s*:\s*['"](get|post|put|patch|delete)['"]/i.exec(lines[k]);
          if (m) { method = m[1]; break; }
        }
        hits.push({ method: method.toUpperCase(), path: f[1], file: ds.rel, line: lineNo });
        return;
      }
      const h = /this\.http\.(get|post|put|patch|delete)\(\s*[`'"]?([^`'",)]+)/i.exec(ln);
      if (h) hits.push({ method: h[1].toUpperCase(), path: h[2].trim(), file: ds.rel, line: lineNo });
    });
  }
  return hits;
}

export function usage(tool: string, extras = '') {
  console.error(`USAGE: ts-node ${tool}.ts <pageRoot> [--module=<m>]${extras}`);
  process.exit(2);
}