/**
 * MCP (Model Context Protocol) stdio adapter.
 *
 * Exposes the engine to any agent: validate, parse, run and discover. The
 * protocol is newline-delimited JSON-RPC 2.0, implemented with no dependencies.
 *
 *   oma mcp
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { auditSyntax } from '../../src/audit.mjs';
import { loadBarrel } from '../../src/barrel.mjs';
import { execute } from '../../src/interpreter.mjs';
import { parsePseudocode } from '../../src/parse.mjs';
import { formatReport, writeSnapshot } from '../../src/reporter.mjs';
import { loadVocab } from '../../src/vocab.mjs';

const ENGINE_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const DEFAULT_VOCAB = path.join(ENGINE_ROOT, '02-language', 'vocab.base.yaml');
const VERSION = '0.1.0';
const PROTOCOL_VERSION = '2024-11-05';

const TOOLS = [
  {
    name: 'oma_version',
    description: 'Return the engine version.',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'oma_check_syntax',
    description: 'Validate a document against a pseudocode vocabulary. Returns PASS or FAIL.',
    inputSchema: {
      type: 'object',
      required: ['path'],
      properties: {
        path: { type: 'string', description: 'Document to validate.' },
        vocab: { type: 'string', description: 'Vocabulary file (defaults to the bundled base).' },
        checker: { type: 'string', description: 'Optional external checker (e.g. A1 check-syntax.py).' },
      },
    },
  },
  {
    name: 'oma_parse',
    description: 'Parse a mechanism into IR JSON without executing it.',
    inputSchema: {
      type: 'object',
      required: ['path'],
      properties: {
        path: { type: 'string' },
        vocab: { type: 'string' },
      },
    },
  },
  {
    name: 'oma_run',
    description: 'Execute a mechanism through its barrel and return the REPORT.',
    inputSchema: {
      type: 'object',
      required: ['path'],
      properties: {
        path: { type: 'string' },
        barrel: { type: 'string' },
        vocab: { type: 'string' },
        entries: { type: 'object', additionalProperties: { type: 'string' } },
        cwd: { type: 'string' },
        timeoutMs: { type: 'number' },
        report: { type: 'string', description: 'Optional snapshot path.' },
      },
    },
  },
  {
    name: 'oma_discover',
    description: 'Scan a root for pseudocode mechanisms, barrels and vocabularies.',
    inputSchema: {
      type: 'object',
      required: ['root'],
      properties: {
        root: { type: 'string' },
        maxDepth: { type: 'number' },
      },
    },
  },
];

function discover(root, maxDepth = 6) {
  const mechanisms = [];
  const barrels = [];
  const vocabs = [];
  const walk = (dir, depth) => {
    if (depth > maxDepth) return;
    let entries;
    try { entries = readdirSync(dir, { withFileTypes: true }); } catch { return; }
    for (const e of entries) {
      if (e.name === 'node_modules' || e.name === '.git') continue;
      const full = path.join(dir, e.name);
      if (e.isDirectory()) { walk(full, depth + 1); continue; }
      if (e.name.endsWith('.pseudo')) mechanisms.push(full);
      else if (e.name === 'barrel.yaml' || e.name === 'barrel.yml') barrels.push(full);
      else if (e.name === 'vocab.yaml' || e.name === 'vocab.base.yaml' || e.name.startsWith('vocab.')) vocabs.push(full);
    }
  };
  walk(root, 0);
  return { root, mechanisms, barrels, vocabs };
}

function callTool(name, args = {}) {
  switch (name) {
    case 'oma_version':
      return { ok: true, result: { version: VERSION, protocolVersion: PROTOCOL_VERSION } };

    case 'oma_check_syntax': {
      if (!args.path) throw new Error('oma_check_syntax requires "path"');
      const res = auditSyntax({ path: args.path, vocab: args.vocab ?? DEFAULT_VOCAB, checker: args.checker });
      return { ok: res.ok, result: { ok: res.ok, checker: res.checker, exitCode: res.exitCode, output: res.stdout || res.stderr } };
    }

    case 'oma_parse': {
      if (!args.path) throw new Error('oma_parse requires "path"');
      const vocab = loadVocab(args.vocab ?? DEFAULT_VOCAB);
      const program = parsePseudocode(readFileSync(args.path, 'utf8'), vocab, args.path);
      return { ok: true, result: program };
    }

    case 'oma_run': {
      if (!args.path) throw new Error('oma_run requires "path"');
      const vocab = loadVocab(args.vocab ?? DEFAULT_VOCAB);
      const program = parsePseudocode(readFileSync(args.path, 'utf8'), vocab, args.path);
      const barrel = args.barrel
        ? loadBarrel(args.barrel)
        : { tools: {}, dir: args.cwd ?? process.cwd(), file: null, barrel: 'none', catalog: {} };
      const report = execute(program, {
        barrel,
        entries: args.entries ?? {},
        cwd: args.cwd,
        timeoutMs: args.timeoutMs ?? 120000,
      });
      if (args.report) writeSnapshot(report, args.report);
      return { ok: report.verdict === 'PASS', result: { report, formatted: formatReport(report) } };
    }

    case 'oma_discover': {
      if (!args.root) throw new Error('oma_discover requires "root"');
      const root = path.resolve(args.root);
      try { statSync(root); } catch { throw new Error(`root not found: ${root}`); }
      return { ok: true, result: discover(root, args.maxDepth ?? 6) };
    }

    default:
      throw new Error(`unknown tool: ${name}`);
  }
}

function send(message) {
  process.stdout.write(`${JSON.stringify(message)}\n`);
}

function reply(id, result) {
  send({ jsonrpc: '2.0', id, result });
}

function replyError(id, code, message) {
  send({ jsonrpc: '2.0', id, error: { code, message } });
}

function handle(message) {
  const { id, method, params } = message;
  switch (method) {
    case 'initialize':
      reply(id, {
        protocolVersion: PROTOCOL_VERSION,
        capabilities: { tools: {} },
        serverInfo: { name: 'akuri-pseudocode', version: VERSION },
      });
      return;
    case 'notifications/initialized':
    case 'initialized':
      return;
    case 'ping':
      reply(id, {});
      return;
    case 'tools/list':
      reply(id, { tools: TOOLS });
      return;
    case 'tools/call': {
      const name = params?.name;
      try {
        const { ok, result } = callTool(name, params?.arguments ?? {});
        reply(id, {
          content: [{ type: 'text', text: JSON.stringify({ ok, result }, null, 2) }],
          isError: !ok,
        });
      } catch (error) {
        reply(id, { content: [{ type: 'text', text: error.message }], isError: true });
      }
      return;
    }
    case 'resources/list':
      reply(id, { resources: [] });
      return;
    case 'prompts/list':
      reply(id, { prompts: [] });
      return;
    default:
      if (id !== undefined) replyError(id, -32601, `method not found: ${method}`);
  }
}

export function startMcpServer() {
  let buffer = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', (chunk) => {
    buffer += chunk;
    let idx;
    while ((idx = buffer.indexOf('\n')) !== -1) {
      const line = buffer.slice(0, idx).trim();
      buffer = buffer.slice(idx + 1);
      if (!line) continue;
      let message;
      try { message = JSON.parse(line); } catch { continue; }
      try { handle(message); } catch (error) {
        if (message.id !== undefined) replyError(message.id, -32603, error.message);
      }
    }
  });
}

export { callTool, discover, TOOLS };
