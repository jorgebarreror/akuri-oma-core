#!/usr/bin/env node
// adl-to-structure.mjs — derive the page-spec DESIGN half from an ADL sketch.
//
// The design (structure) belongs to ADL, owned by akuri-adl: this tool asks the
// engine for the renderer-agnostic Design Plan and maps the Plan's page tree to
// the page-spec `structure` and `descriptor.ui` blocks. It never parses ADL and
// never invents the logic/lifecycle/requests half — those are authored.
//
//   node tools/adl-to-structure.mjs <page.adl> [--layout <file>] [--data <file>] [--json]
//
// Engine root: AKURI_ADL_ROOT, else `$AKURI_ROOT/oma/languages/adl`.
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PACK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ROOT = process.env.AKURI_ROOT ?? path.resolve(PACK, '..', '..', '..', '..');
const ENGINE = process.env.AKURI_ADL_ROOT ?? path.join(ROOT, 'oma', 'languages', 'adl');
const BIN = path.join(ENGINE, 'bin', 'adl.mjs');

const argv = process.argv.slice(2);
const flag = (name) => {
  const i = argv.indexOf(`--${name}`);
  return i !== -1 ? argv[i + 1] : undefined;
};
const pageFile = argv.find((a) => !a.startsWith('--') && a !== flag('layout') && a !== flag('data'));
const asJson = argv.includes('--json');

if (!pageFile || !existsSync(BIN)) {
  process.stderr.write(BIN === undefined || !existsSync(BIN)
    ? `akuri-adl engine not found: ${BIN} (set AKURI_ADL_ROOT)\n`
    : 'usage: node tools/adl-to-structure.mjs <page.adl> [--layout <file>] [--data <file>] [--json]\n');
  process.exit(BIN && existsSync(BIN) ? 64 : 2);
}

const args = [BIN, 'plan', pageFile];
if (flag('layout')) args.push('--layout', flag('layout'));
if (flag('data')) args.push('--data', flag('data'));
const res = spawnSync(process.execPath, args, { encoding: 'utf8' });
if (res.status !== 0) {
  process.stderr.write(res.stderr || res.stdout || 'adl plan failed\n');
  process.exit(res.status ?? 1);
}
const plan = JSON.parse(res.stdout);

const walk = (nodes, visit) => {
  for (const node of nodes ?? []) {
    visit(node);
    walk(node.children, visit);
  }
};

const pageNode = (plan.page ?? []).find((n) => n.kind === 'PAGE') ?? plan.page?.[0] ?? null;
if (!pageNode) {
  process.stderr.write('plan has no PAGE node\n');
  process.exit(1);
}

const areas = (pageNode.children ?? []).filter((n) => n.kind === 'AREA');
const areaNames = areas.map((a) => a.name || 'area');
const sections = [];
const containers = ['page', ...areas.map(() => 'area')];
const rows = [];
const fields = [];

walk(pageNode.children, (node) => {
  if (node.kind === 'CONTAINER') {
    const name = String(node.name || 'container').toLowerCase();
    if (!containers.includes(name)) containers.push(name);
    if (name === 'row' && !rows.includes('row')) rows.push('row');
  }
  if (node.kind === 'SECTION') sections.push(node.name);
  if (node.kind === 'CONTENT' || node.kind === 'COMPONENT') {
    const field = { id: node.name };
    if (node.attrs?.bind) field.bind = node.attrs.bind;
    if (node.attrs?.use) field.use = node.attrs.use;
    fields.push(field);
  }
});

const spine = areas.length
  ? `page → area(${areaNames.join('|')}) → section*`
  : 'page → section*';

const structure = { spine, containers, rows, sections, fields };
const ui = { containers, rows, sections, fields };

if (asJson) {
  process.stdout.write(`${JSON.stringify({ structure, descriptor: { ui } }, null, 2)}\n`);
} else {
  const list = (a) => `[${a.join(', ')}]`;
  const out = [];
  out.push('structure:');
  out.push(`  spine: "${spine}"`);
  out.push(`  containers: ${list(containers)}`);
  out.push(`  rows: ${list(rows)}`);
  out.push(`  sections: ${list(sections)}`);
  if (fields.length === 0) {
    out.push('  fields: []');
  } else {
    out.push('  fields:');
    for (const f of fields) {
      const parts = [`id: ${f.id}`];
      if (f.bind) parts.push(`bind: ${f.bind}`);
      if (f.use) parts.push(`use: ${f.use}`);
      out.push(`    - { ${parts.join(', ')} }`);
    }
  }
  out.push('descriptor:');
  out.push('  ui:');
  out.push(`    containers: ${list(containers)}`);
  out.push(`    rows: ${list(rows)}`);
  out.push(`    sections: ${list(sections)}`);
  out.push(`    fields: ${list(fields.map((f) => f.id))}`);
  process.stdout.write(`${out.join('\n')}\n`);
}
