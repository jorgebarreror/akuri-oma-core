#!/usr/bin/env node
// adl — Akuri Design Language CLI (deterministic, zero-dependency).
//
//   adl version
//   adl check <file.adl…> [--data <file>] [--vocab <file>] [--json]
//   adl tree  <file.adl> [--vocab <file>]
//   adl binds <file.adl…> [--data <file>] [--vocab <file>]
//   adl plan  <page.adl> [--layout <file>] [--data <file>] [--out <file>]
//   adl parse <file.adl> [--vocab <file>]
//   adl check-self
//   adl mcp
//
// `check` emits the akuri-pseudocode tool contract (PASS:/FAIL:/WARN:/INFO:)
// so it can be wired as an engine tool/mechanism.
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEFAULT_VOCAB_FILE, parseAdl, treeLines, collectBinds } from '../src/adl.mjs';
import { checkNorms } from '../src/check.mjs';
import { getPath, loadData } from '../src/datalite.mjs';
import { buildPlan, PLAN_SCHEMA } from '../src/plan.mjs';
import { loadVocab } from '../src/vocab.mjs';
import { finding, summarize } from '../src/reporter.mjs';

const ENGINE_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const VERSION = '0.1.0';
const SCOPE = 'adl/check';

const ARGV = process.argv.slice(2);
const COMMAND = ARGV[0];
const POSITIONAL = [];
const FLAGS = {};
for (let i = 1; i < ARGV.length; i += 1) {
  const a = ARGV[i];
  if (!a.startsWith('--')) {
    POSITIONAL.push(a);
    continue;
  }
  const eq = a.indexOf('=');
  if (eq >= 0) {
    FLAGS[a.slice(2, eq)] = a.slice(eq + 1);
  } else {
    const next = ARGV[i + 1];
    if (next && !next.startsWith('--')) {
      FLAGS[a.slice(2)] = next;
      i += 1;
    } else {
      FLAGS[a.slice(2)] = true;
    }
  }
}
const flagStr = (name) => (typeof FLAGS[name] === 'string' ? FLAGS[name] : undefined);

function loadVocabFile(file) {
  return loadVocab(file ?? DEFAULT_VOCAB_FILE);
}

function loadDataFile(file) {
  if (!file) return undefined;
  return loadData(readFileSync(file, 'utf8'), file);
}

function pageNode(parsed) {
  return parsed.root.children.find((c) => c.kind === 'PAGE') ?? null;
}

// A page names its layout with `USES | layout=<name>`. Resolve it next to the page
// (same dir or ../layouts), or by matching a LAYOUT of that name among siblings.
function resolveLayout(pageFile, parsed, explicit) {
  if (explicit) return existsSync(explicit) ? explicit : path.resolve(explicit);
  const name = pageNode(parsed)?.children.find((c) => c.kind === 'USES')?.attrs?.layout;
  if (!name) return undefined;
  const base = path.dirname(pageFile);
  const dirs = [base, path.resolve(base, '..'), path.resolve(base, 'layouts'), path.resolve(base, '..', 'layouts')];
  for (const dir of dirs) {
    const named = path.resolve(dir, `${name}.adl`);
    if (existsSync(named)) return named;
  }
  for (const root of [path.resolve(base, '..'), base]) {
    if (!existsSync(root)) continue;
    for (const entry of readdirSync(root, { withFileTypes: true })) {
      if (!entry.isFile() || !entry.name.endsWith('.adl')) continue;
      const full = path.join(root, entry.name);
      const candidate = parseAdl(readFileSync(full, 'utf8'), full);
      const lay = candidate.root.children.find((c) => c.kind === 'LAYOUT');
      if (lay && lay.name === name) return full;
    }
  }
  return undefined;
}

function resolveData(pageFile, parsed, explicit) {
  if (explicit) return explicit;
  const src = pageNode(parsed)?.children.find((c) => c.kind === 'DATA')?.attrs?.source;
  return src ? path.resolve(path.dirname(pageFile), src) : undefined;
}

function cmdCheck(files, dataFile, jsonOnly) {
  const vocab = loadVocabFile(flagStr('vocab'));
  const data = loadDataFile(dataFile);
  const results = [];
  let failed = 0;
  let warned = 0;
  for (const file of files) {
    if (!file) continue;
    const parsed = parseAdl(readFileSync(file, 'utf8'), file, vocab);
    const report = checkNorms(parsed, { data, vocab });
    results.push({ file, ...report });
    if (!report.ok) failed += 1;
    if (report.warnings.length) warned += 1;
    if (!jsonOnly) for (const line of summarize(report, SCOPE, file)) process.stdout.write(`${line}\n`);
  }
  if (jsonOnly) {
    process.stdout.write(`${JSON.stringify({ files: results, failed, warned }, null, 2)}\n`);
  } else {
    process.stdout.write(finding('INFO', SCOPE, `(${files.length} file(s)) failed=${failed} warned=${warned}`) + '\n');
  }
  return failed > 0 ? 1 : 0;
}

function cmdTree(files) {
  const vocab = loadVocabFile(flagStr('vocab'));
  for (const file of files) {
    if (!file) continue;
    const parsed = parseAdl(readFileSync(file, 'utf8'), file, vocab);
    process.stdout.write(`${file}\n`);
    for (const line of treeLines(parsed.root)) process.stdout.write(`  ${line}\n`);
  }
  return 0;
}

function cmdBinds(files, dataFile) {
  const vocab = loadVocabFile(flagStr('vocab'));
  const data = loadDataFile(dataFile);
  const binds = [];
  for (const file of files) {
    if (!file) continue;
    const parsed = parseAdl(readFileSync(file, 'utf8'), file, vocab);
    for (const b of collectBinds(parsed.root)) binds.push(b);
  }
  for (const b of [...new Set(binds)]) {
    const resolved = data && b.startsWith('data.') ? getPath(data, b.slice(5)) !== undefined : undefined;
    const mark = resolved === undefined ? '?' : resolved ? 'ok' : 'MISSING';
    process.stdout.write(`${b}\t${mark}\n`);
  }
  return 0;
}

function cmdPlan(pageFile) {
  if (!pageFile) {
    process.stderr.write('plan requires a page file\n');
    return 2;
  }
  const vocab = loadVocabFile(flagStr('vocab'));
  const page = parseAdl(readFileSync(pageFile, 'utf8'), pageFile, vocab);
  const layoutFile = resolveLayout(pageFile, page, flagStr('layout'));
  const layout = layoutFile ? parseAdl(readFileSync(layoutFile, 'utf8'), layoutFile, vocab) : null;
  const data = loadDataFile(resolveData(pageFile, page, flagStr('data')));
  const plan = buildPlan({ page, layout, data, project: flagStr('project') });
  const text = `${JSON.stringify(plan, null, 2)}\n`;
  if (flagStr('out')) {
    writeFileSync(flagStr('out'), text);
    process.stdout.write(finding('INFO', 'adl/plan', `wrote ${flagStr('out')} (schemaVersion ${PLAN_SCHEMA})`) + '\n');
  } else {
    process.stdout.write(text);
  }
  return 0;
}

function cmdParse(file) {
  if (!file) {
    process.stderr.write('parse requires a file\n');
    return 2;
  }
  const vocab = loadVocabFile(flagStr('vocab'));
  const parsed = parseAdl(readFileSync(file, 'utf8'), file, vocab);
  process.stdout.write(`${JSON.stringify({ docType: parsed.docType, root: parsed.root }, null, 2)}\n`);
  return 0;
}

function selfFiles() {
  const dir = path.join(ENGINE_ROOT, 'examples');
  const out = [];
  if (!existsSync(dir)) return out;
  const walk = (d) => {
    for (const e of readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, e.name);
      if (e.isDirectory()) walk(full);
      else if (e.name.endsWith('.adl')) out.push(full);
    }
  };
  walk(dir);
  return out.sort();
}

function cmdCheckSelf() {
  const files = selfFiles();
  if (!files.length) {
    process.stderr.write('check-self: no .adl files under examples/\n');
    return 2;
  }
  let failed = 0;
  for (const file of files) {
    const code = cmdCheck([file], path.join(ENGINE_ROOT, 'examples', 'data', 'index.data.yaml'), false);
    if (code) failed += 1;
  }
  return failed ? 1 : 0;
}

function usage() {
  process.stdout.write(
    [
      'adl — deterministic engine for the Akuri Design Language',
      '',
      'Usage:',
      '  adl check <file.adl…> [--data <file>] [--vocab <file>] [--json]',
      '  adl tree  <file.adl> [--vocab <file>]',
      '  adl binds <file.adl…> [--data <file>]',
      '  adl plan  <page.adl> [--layout <file>] [--data <file>] [--out <file>]',
      '  adl parse <file.adl> [--vocab <file>]',
      '  adl check-self',
      '  adl mcp',
      '  adl version',
      '',
    ].join('\n'),
  );
  return 0;
}

async function main() {
  switch (COMMAND) {
    case 'version':
      process.stdout.write(`${VERSION}\n`);
      return 0;
    case 'check':
      return cmdCheck(POSITIONAL, flagStr('data'), Boolean(FLAGS.json));
    case 'tree':
      return cmdTree(POSITIONAL);
    case 'binds':
      return cmdBinds(POSITIONAL, flagStr('data'));
    case 'plan':
      return cmdPlan(POSITIONAL[0]);
    case 'parse':
      return cmdParse(POSITIONAL[0]);
    case 'check-self':
      return cmdCheckSelf();
    case 'mcp': {
      const { startMcpServer } = await import('../adapters/mcp/server.mjs');
      startMcpServer();
      return 0;
    }
    case undefined:
    case 'help':
    case '--help':
    case '-h':
      return usage();
    default:
      process.stderr.write(`unknown command: ${COMMAND}\n`);
      return usage() || 2;
  }
}

main()
  .then((code) => { process.exitCode = code; })
  .catch((error) => {
    process.stderr.write(`adl: ${error.stack || error.message}\n`);
    process.exitCode = 1;
  });
