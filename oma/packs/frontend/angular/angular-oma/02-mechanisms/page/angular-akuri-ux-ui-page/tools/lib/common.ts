/**
 * lib/common.ts — shared helpers for the deterministic angular-akuri-ux-ui-page tools.
 * Imports ONLY fs/path (no Angular, no browser) so it compiles with plain node/tsc.
 * Mirrors the proven angular-akuri-oma-page lib/common.ts, adapted to Stage-2 UX/UI
 * evaluation: BEFORE opening the real page, Stage-1 (endpoint) gate MUST be PASS; the
 * page's ui-ux spec (docs/testing/ui-ux/spec.md or docs/ui-ux/) drives the scenarios.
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

export interface PageFile { rel: string; content: string }
export interface PageFiles {
  name: string;
  root: string;
  page: PageFile | null;
  sections: PageFile[];
  ui: PageFile[];
  routes: PageFile[];
  moduleRoot: string;
}

export function loadPage(pageRoot: string): PageFiles {
  const name = path.basename(pageRoot);
  const moduleRoot = path.dirname(path.dirname(pageRoot));
  const pfx = (p: string): PageFile => ({ rel: p, content: read(p) });
  const sections: PageFile[] = [];
  const ui: PageFile[] = [];
  let page: PageFile | null = null;
  for (const f of walk(pageRoot, ['.ts'])) {
    if (/[/\\]sections[/\\]/.test(f)) sections.push(pfx(f));
    else if (path.basename(f) === name + '.page.ts') page = pfx(f);
    else ui.push(pfx(f));
  }
  const routes = walk(moduleRoot, ['.routes.ts']).map(pfx);
  return { name, root: pageRoot, page, sections, ui, routes, moduleRoot };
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

/** Localize the canonical ui-ux spec: docs/testing/ui-ux/spec.md (primary) or docs/ui-ux/ (legacy). */
export function uxuiSpec(pageRoot: string): string {
  const prim = path.join(pageRoot, 'docs', 'testing', 'ui-ux', 'spec.md');
  if (fs.existsSync(prim)) return prim;
  const legacyDir = path.join(pageRoot, 'docs', 'ui-ux');
  if (fs.existsSync(legacyDir)) {
    const files = walk(legacyDir, ['.md']);
    if (files.length) return files[0];
  }
  return prim; // caller reports missing
}

/** Canonical report site: docs/reports/report-<ts>/ — DIFFERENT from structural audits. */
export function reportsDir(pageRoot: string): string {
  return path.join(pageRoot, 'docs', 'reports');
}

/** Reads the Stage-1 gate marker. Returns 'PASS' | 'FAIL' | 'MISSING'. The runner writes
 *  docs/reports/gate-stage1.json with {"verdict":"PASS|FAIL"} via the endpoints mechanism. */
export function stage1Gate(pageRoot: string): 'PASS' | 'FAIL' | 'MISSING' {
  const marker = path.join(pageRoot, 'docs', 'reports', 'gate-stage1.json');
  try {
    const obj = JSON.parse(read(marker));
    return obj?.verdict === 'PASS' ? 'PASS' : 'FAIL';
  } catch { return 'MISSING'; }
}

export function usage(tool: string, extras = '') {
  console.error(`USAGE: ts-node ${tool}.ts <pageRoot> [--module=<m>]${extras}`);
  process.exit(2);
}