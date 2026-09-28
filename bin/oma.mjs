#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { auditSyntax } from '../src/audit.mjs';
import { loadBarrel } from '../src/barrel.mjs';
import { execute } from '../src/interpreter.mjs';
import { parsePseudocode } from '../src/parse.mjs';
import { formatReport, writeSnapshot } from '../src/reporter.mjs';
import { loadVocab } from '../src/vocab.mjs';

const ENGINE_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DEFAULT_VOCAB = path.join(ENGINE_ROOT, '02-language', 'vocab.base.yaml');
const VERSION = '0.2.0';

const SELF_DOCS = [
  '01-philosophy/README.md',
  '02-language/README.md',
  '02-language/pseudocode-language.md',
  '03-contracts/README.md',
  '04-how-to/README.md',
  '04-how-to/create-a-mechanism.md',
  '04-how-to/add-a-tool.md',
  '04-how-to/run-and-validate.md',
  '05-engine/README.md',
];

function parseArgv(argv) {
  const positional = [];
  const opts = {};
  const entries = {};
  const takeEntry = (raw) => {
    const [key, ...rest] = String(raw).split('=');
    entries[key] = rest.join('=');
  };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const m = /^--([^=]+)=(.*)$/.exec(a);
      const key = m ? m[1] : a.slice(2);
      const value = m ? m[2] : argv[++i];
      if (key === 'entry') takeEntry(value);
      else opts[key] = value;
    } else {
      positional.push(a);
    }
  }
  return { positional, opts, entries };
}

function usage() {
  process.stdout.write(
    [
      'oma — deterministic engine for the akuri-oma pseudocode language',
      '',
      'Usage:',
      '  oma check-syntax --vocab <file> --path <doc> [--checker <tool>]',
      '  oma parse <mechanism.pseudo> [--vocab <file>] [--json]',
      '  oma run <mechanism.pseudo> [--barrel <file>] [--vocab <file>]',
      '      [--entry key=value]... [--report <file>] [--cwd <dir>] [--timeout <ms>]',
      '  oma check-self',
      '  oma mcp',
      '  oma version',
      '',
    ].join('\n'),
  );
}

function cmdCheckSyntax(opts) {
  if (!opts.path) {
    process.stderr.write('check-syntax requires --path <doc>\n');
    return 2;
  }
  const res = auditSyntax({
    path: opts.path,
    vocab: opts.vocab ?? DEFAULT_VOCAB,
    checker: opts.checker,
  });
  process.stdout.write(res.stdout);
  if (res.stderr) process.stderr.write(res.stderr);
  return res.ok ? 0 : 1;
}

function cmdParse(positional, opts) {
  const file = positional[0];
  if (!file) {
    process.stderr.write('parse requires a mechanism file\n');
    return 2;
  }
  const vocab = loadVocab(opts.vocab ?? DEFAULT_VOCAB);
  const program = parsePseudocode(readFileSync(file, 'utf8'), vocab, file);
  process.stdout.write(`${JSON.stringify(program, null, 2)}\n`);
  return 0;
}

function cmdRun(positional, opts, entries) {
  const file = positional[0];
  if (!file) {
    process.stderr.write('run requires a mechanism file\n');
    return 2;
  }
  const vocab = loadVocab(opts.vocab ?? DEFAULT_VOCAB);
  const program = parsePseudocode(readFileSync(file, 'utf8'), vocab, file);
  const barrel = opts.barrel
    ? loadBarrel(opts.barrel)
    : { tools: {}, dir: opts.cwd ?? process.cwd(), file: null, barrel: 'none', catalog: {} };

  process.stdout.write(`[oma] run ${file}\n`);
  const report = execute(program, {
    barrel,
    entries,
    cwd: opts.cwd,
    timeoutMs: opts.timeout ? Number(opts.timeout) : 120000,
    log: (m) => process.stdout.write(`${m}\n`),
  });
  process.stdout.write(`${formatReport(report)}\n`);
  if (opts.report) {
    writeSnapshot(report, opts.report);
    process.stdout.write(`[oma] snapshot ${opts.report}\n`);
  }
  return report.verdict === 'PASS' ? 0 : 1;
}

function cmdCheckSelf(opts) {
  const vocab = opts.vocab ?? DEFAULT_VOCAB;
  let failed = 0;
  for (const rel of SELF_DOCS) {
    const abs = path.join(ENGINE_ROOT, rel);
    const res = auditSyntax({ path: abs, vocab });
    const status = res.ok ? 'PASS' : 'FAIL';
    process.stdout.write(`${status}  ${rel}\n`);
    if (!res.ok) {
      failed += 1;
      process.stdout.write(res.stdout);
    }
  }
  return failed === 0 ? 0 : 1;
}

async function main() {
  const [command, ...rest] = process.argv.slice(2);
  const { positional, opts, entries } = parseArgv(rest);

  switch (command) {
    case 'version':
      process.stdout.write(`${VERSION}\n`);
      return 0;
    case 'check-syntax':
      return cmdCheckSyntax(opts);
    case 'parse':
      return cmdParse(positional, opts);
    case 'run':
      return cmdRun(positional, opts, entries);
    case 'check-self':
      return cmdCheckSelf(opts);
    case 'mcp': {
      const { startMcpServer } = await import('../adapters/mcp/server.mjs');
      startMcpServer();
      return 0;
    }
    case undefined:
    case 'help':
    case '--help':
    case '-h':
      usage();
      return 0;
    default:
      process.stderr.write(`unknown command: ${command}\n`);
      usage();
      return 2;
  }
}

main()
  .then((code) => { process.exitCode = code; })
  .catch((error) => {
    process.stderr.write(`oma: ${error.stack || error.message}\n`);
    process.exitCode = 1;
  });
