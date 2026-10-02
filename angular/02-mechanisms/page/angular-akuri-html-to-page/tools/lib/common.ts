/**
 * lib/common.ts — shared helpers for the deterministic angular-akuri-html-to-page tools.
 * Imports ONLY fs/path/child_process/regex (no Angular, no HTTP) so it compiles with plain
 * node/tsc. Mirrors the proven angular-akuri-oma-page tools/lib/common.ts.
 */
import * as fs from 'fs';
import * as path from 'path';
import { execFileSync } from 'child_process';

export type Verdict = 'PASS' | 'FAIL' | 'WARN' | 'INFO';

export class Reporter {
  failed = 0;
  warns = 0;
  constructor(public tool: string, public subject: string, public domain: string) {}
  add(v: Verdict, message: string, file?: string, line?: number) {
    const loc = file ? ` @ ${file}${line ? ':' + line : ''}` : '';
    console.log(`${v}: [${this.tool}/${this.domain}] (${this.subject})${message}${loc}`);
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
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(full, extensions));
    else if (extensions.some(x => e.name.endsWith(x))) out.push(full);
  }
  return out;
}

/** CLI arg reader: --key=value | --key value */
export function arg(argv: string[], key: string): string | undefined {
  const prefix = `--${key}`;
  const eq = argv.find(v => v.startsWith(`${prefix}=`));
  if (eq) return eq.slice(prefix.length + 1);
  const i = argv.indexOf(prefix);
  if (i >= 0 && i + 1 < argv.length) return argv[i + 1];
  return undefined;
}

export const hasFlag = (argv: string[], key: string): boolean => argv.includes(`--${key}`);

/** Local ts-node binary (mechanism node_modules), else PATH. */
export function tsNodeBin(): string {
  const local = path.join(__dirname, '..', '..', 'node_modules', '.bin', 'ts-node');
  return fs.existsSync(local) ? local : 'ts-node';
}

/** Run a tool synchronously, return { code, out } (never throws). */
export function run(script: string, args: string[], cwd?: string): { code: number; out: string } {
  try {
    const out = String(execFileSync(tsNodeBin(), [script, ...args], { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }));
    return { code: 0, out };
  } catch (e: any) {
    return { code: typeof e.status === 'number' ? e.status : 1, out: String(e.stdout || '') + String(e.stderr || '') };
  }
}

// ---------------------------------------------------------------------------
// Plan schema (integration.plan.json) — the deterministic HTML→OMA proposal.
// ---------------------------------------------------------------------------
export interface PlanField { name: string; type: string; kind?: 'input' | 'select' | 'textarea' | 'checkbox'; }
/** layer: 'layout' (shell chrome) | 'page' (body content). */
export type PlanLayer = 'layout' | 'page';
export interface PlanSection {
  id: string;
  name: string;
  tag: string;
  heading: string;
  texts: string[];
  actions: string[];
  links: { href: string; label: string }[];
  fields: PlanField[];
  items: Record<string, string>[];
  table?: { headers: string[]; rows: string[][] };
  dsComponents: string[];
  dataModel: string | null;
  /** Which LAYER this block belongs to (layout shell vs page body). */
  layer: PlanLayer;
  /** Layout area when `layer='layout'` (header|nav|aside|footer); else 'body'. */
  area: string;
  /** Columns hinted by the source grid (`grid-cols-N`) — the container structure. */
  columns: number;
  /** Inner container kind of the section: grid / flex / stack. */
  layoutKind: 'grid' | 'flex' | 'stack';
  /** Short status/tag texts found in the section (badges/chips). */
  badges: string[];
  /** True when the section's items look like KPI stats (value + label). */
  stat: boolean;
}
export interface PlanModel { name: string; fields: PlanField[]; }
/** Two-layer structure extracted from the source: LAYOUT (shell) + PAGE (body). */
export interface PlanStructure {
  layout: { id: string; area: string }[];
  page: { id: string; name: string; columns: number; layoutKind: string }[];
}
export interface IntegrationPlan {
  generatedBy: string;
  version: string;
  inputs: {
    html: string;
    moduleRoot: string;
    designSystem: string;
    apiSdk: string;
    page: string;
    layout: string;
    route: string;
  };
  source: { title: string; lang: string };
  page: {
    name: string;
    stem: string;
    selector: string;
    layout: string;
    route: string;
    dataOrigin: 'mock' | 'api-sdk';
  };
  sections: PlanSection[];
  structure: PlanStructure;
  models: PlanModel[];
  /**
   * Three entry routes converge on the SAME canonical Akuri-OMA page. The difference is
   * WHAT the input is — it only changes phases 1–2:
   *   design-first           — preliminary design (HTML wireframe) exists: analyze it and
   *                            propose the models from it, carried as mock data.
   *   business-logic-first   — no preliminary design: inventory api-sdk/backend/DB and
   *                            propose the design over data that is known to exist, so the
   *                            models are aligned with the backend from day one.
   *   existing-page          — an Angular page ALREADY EXISTS but is not well built:
   *                            analyze its source, then NORMALIZE it in place (structure
   *                            + design system) without losing key elements. Its
   *                            business/ layer and its state are preserved, not rewritten.
   * Phases 3 (manual design fixes) and 4 (wire real data) are identical for the three.
   */
  protocol: {
    route: ProtocolRoute;
    /** Current phase of the artifact (1..4). */
    phase: number;
    phases: string[];
  };
  i18n: { es: Record<string, string>; en: Record<string, string> };
  designSystem: { path: string; components: string[]; tokens: string[] };
  warnings: string[];
}

/** Entry route of the 4-phase protocol (what the input is). */
export type ProtocolRoute = 'design-first' | 'business-logic-first' | 'existing-page';

export const PAGE_FILE = 'integration.plan.json';

/** Phases per entry route. Phases 3–4 coincide: the artifact is the same. */
export const PROTOCOL_PHASES: Record<ProtocolRoute, string[]> = {
  'design-first': ['1-analyze-html', '2-convert-mock', '3-adjust-design', '4-wire-logic'],
  'business-logic-first': ['1-inventory-api-sdk', '2-propose-design', '3-adjust-design', '4-wire-logic'],
  'existing-page': ['1-analyze-source', '2-normalize', '3-adjust-design', '4-wire-logic'],
};

// ---------------------------------------------------------------------------
// Source inventory (docs/proposal/source.inventory.json) — route `existing-page`.
// The KEY ELEMENTS of the incoming Angular page: phase 2 must reproduce them and
// check-normalize fails if any of them disappears from the normalized output.
// ---------------------------------------------------------------------------
export interface SourceInventory {
  generatedBy: 'analyze-source';
  /** Absolute path of the incoming .page.ts the inventory was taken from. */
  sourceFile: string;
  /** @akuri-page header of the page (page/route/layout/…), as found. */
  header: Record<string, string>;
  /** Existing state service class the output must KEEP (never regenerated). */
  stateService: string;
  /** Existing business layer (class + specifier) — reused instead of regenerated. */
  businessImports: { name: string; from: string }[];
  /** i18n keys already used by the template. */
  i18nKeys: string[];
  /** Static ids / anchors present in the template. */
  ids: string[];
  /** `(event)="..."` handlers present in the template. */
  handlers: string[];
  /** Interpolated/bound member accesses on the page state (`state.vm`, …). */
  stateMembers: string[];
  /** Visible text nodes (must survive: verbatim markup or i18n). */
  texts: string[];
  /** Design-system components already used by the source. */
  dsComponents: string[];
  /** Areas of the source: name, layer and the classes the integrator must keep. */
  areas: { name: string; layer: PlanLayer; classes: string }[];
  /** Per-section split: id + the preserved markup written to docs/source/sections. */
  sections: {
    id: string;
    area: string;
    layer: PlanLayer;
    file: string;
    chars: number;
    /** Visible texts the section's template must still carry (gate: check-normalize). */
    texts: string[];
  }[];
}
export const proposalPath = (pageRoot: string): string => path.join(pageRoot, 'docs', 'proposal', PAGE_FILE);

/** Reads the plan from docs/proposal/integration.plan.json, or null. */
export function readPlan(pageRoot: string): IntegrationPlan | null {
  const p = proposalPath(pageRoot);
  if (!fs.existsSync(p)) return null;
  try { return JSON.parse(fs.readFileSync(p, 'utf8')) as IntegrationPlan; } catch { return null; }
}

export function loadDsContract(startDir: string): any {
  let dir = startDir;
  for (let i = 0; i < 12; i++) {
    const c = path.join(dir, '03-audit-design', 'ds.contract.json');
    if (fs.existsSync(c)) return JSON.parse(fs.readFileSync(c, 'utf8'));
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  // fall back to the sibling angular-akuri-oma-page contract (design-system source of truth)
  const sibling = path.resolve(__dirname, '..', '..', '..', 'angular-akuri-oma-page', 'tools', '03-audit-design', 'ds.contract.json');
  if (fs.existsSync(sibling)) return JSON.parse(fs.readFileSync(sibling, 'utf8'));
  throw new Error('ds.contract.json not found (mechanism nor sibling angular-akuri-oma-page)');
}

export function usage(tool: string, extras = '') {
  console.error(`USAGE: ts-node ${tool}.ts <pageRoot>${extras ? ' ' + extras : ''}`);
  process.exit(2);
}

export const ucFirst = (s: string): string => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
export const kebabToPascal = (name: string): string => name.split(/[-_]/).map(ucFirst).join('');
export const kebabToCamel = (name: string): string => {
  const p = kebabToPascal(name);
  return p.charAt(0).toLowerCase() + p.slice(1);
};
export const kebabToUpperSnake = (name: string): string => name.replace(/-/g, '_').toUpperCase();
