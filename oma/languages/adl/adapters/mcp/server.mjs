/**
 * MCP (Model Context Protocol) stdio adapter.
 *
 * Exposes the ADL engine to any agent: validate, tree, binds, parse and plan.
 * The protocol is newline-delimited JSON-RPC 2.0, implemented with no
 * dependencies.
 *
 *   adl mcp
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseAdl, treeLines, collectBinds, DEFAULT_VOCAB_FILE } from '../../src/adl.mjs';
import { checkNorms } from '../../src/check.mjs';
import { getPath, loadData } from '../../src/datalite.mjs';
import { buildPlan, PLAN_SCHEMA } from '../../src/plan.mjs';
import { loadVocab } from '../../src/vocab.mjs';

const ENGINE_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const VERSION = '0.1.0';
const PROTOCOL_VERSION = '2024-11-05';

const TOOLS = [
  {
    name: 'adl_version',
    description: 'Return the ADL engine version and the Design Plan schemaVersion.',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'adl_check',
    description: 'Validate one or more ADL sketches against the hard norms N01…N11.',
    inputSchema: {
      type: 'object',
      required: ['paths'],
      properties: {
        paths: { type: 'array', items: { type: 'string' }, description: 'Sketch files to validate.' },
        data: { type: 'string', description: 'Optional data file for N11 bind resolution.' },
        vocab: { type: 'string', description: 'Vocabulary file (defaults to the owned base).' },
      },
    },
  },
  {
    name: 'adl_tree',
    description: 'Return the semantic tree of a sketch (blocks and their as= addresses).',
    inputSchema: {
      type: 'object',
      required: ['path'],
      properties: { path: { type: 'string' }, vocab: { type: 'string' } },
    },
  },
  {
    name: 'adl_binds',
    description: 'List every bind= of a sketch and, with data, whether it resolves.',
    inputSchema: {
      type: 'object',
      required: ['paths'],
      properties: {
        paths: { type: 'array', items: { type: 'string' } },
        data: { type: 'string' },
      },
    },
  },
  {
    name: 'adl_parse',
    description: 'Parse a sketch into its AST JSON.',
    inputSchema: {
      type: 'object',
      required: ['path'],
      properties: { path: { type: 'string' }, vocab: { type: 'string' } },
    },
  },
  {
    name: 'adl_plan',
    description: 'Build the renderer-agnostic Design Plan (schemaVersion 1) from a page and its layout.',
    inputSchema: {
      type: 'object',
      required: ['path'],
      properties: {
        path: { type: 'string', description: 'Page sketch.' },
        layout: { type: 'string', description: 'Optional layout sketch (otherwise resolved via USES).' },
        data: { type: 'string', description: 'Optional data file.' },
        project: { type: 'string', description: 'Optional project name carried into the plan.' },
      },
    },
  },
];

function readVocab(file) {
  return loadVocab(file ?? DEFAULT_VOCAB_FILE);
}

function readData(file) {
  return file ? loadData(readFileSync(file, 'utf8'), file) : undefined;
}

function firstPageIndex(parsed) {
  return parsed.root.children.find((c) => c.kind === 'PAGE') ?? null;
}

function resolveLayout(pageFile, parsed, explicit) {
  if (explicit) return explicit;
  const name = firstPageIndex(parsed)?.children.find((c) => c.kind === 'USES')?.attrs?.layout;
  if (!name) return undefined;
  const base = path.dirname(pageFile);
  for (const dir of [base, path.resolve(base, '..'), path.resolve(base, 'layouts')]) {
    const named = path.resolve(dir, `${name}.adl`);
    try { readFileSync(named); return named; } catch { /* keep looking */ }
  }
  return undefined;
}

function callTool(name, args = {}) {
  switch (name) {
    case 'adl_version':
      return { ok: true, result: { version: VERSION, planSchemaVersion: PLAN_SCHEMA, protocolVersion: PROTOCOL_VERSION } };

    case 'adl_check': {
      if (!Array.isArray(args.paths) || !args.paths.length) throw new Error('adl_check requires "paths"');
      const vocab = readVocab(args.vocab);
      const data = readData(args.data);
      const results = args.paths.map((file) => {
        const parsed = parseAdl(readFileSync(file, 'utf8'), file, vocab);
        return { file, ...checkNorms(parsed, { data, vocab }) };
      });
      return { ok: results.every((r) => r.ok), result: { results } };
    }

    case 'adl_tree': {
      if (!args.path) throw new Error('adl_tree requires "path"');
      const parsed = parseAdl(readFileSync(args.path, 'utf8'), args.path, readVocab(args.vocab));
      return { ok: true, result: { docType: parsed.docType, lines: treeLines(parsed.root) } };
    }

    case 'adl_binds': {
      if (!Array.isArray(args.paths) || !args.paths.length) throw new Error('adl_binds requires "paths"');
      const vocab = readVocab(args.vocab);
      const data = readData(args.data);
      const binds = [];
      for (const file of args.paths) {
        const parsed = parseAdl(readFileSync(file, 'utf8'), file, vocab);
        binds.push(...collectBinds(parsed.root));
      }
      const unique = [...new Set(binds)];
      return {
        ok: true,
        result: unique.map((b) => ({
          bind: b,
          resolved: data && b.startsWith('data.') ? getPath(data, b.slice(5)) !== undefined : null,
        })),
      };
    }

    case 'adl_parse': {
      if (!args.path) throw new Error('adl_parse requires "path"');
      const parsed = parseAdl(readFileSync(args.path, 'utf8'), args.path, readVocab(args.vocab));
      return { ok: true, result: { docType: parsed.docType, errors: parsed.errors, root: parsed.root } };
    }

    case 'adl_plan': {
      if (!args.path) throw new Error('adl_plan requires "path"');
      const vocab = readVocab(args.vocab);
      const page = parseAdl(readFileSync(args.path, 'utf8'), args.path, vocab);
      const layoutFile = resolveLayout(args.path, page, args.layout);
      const layout = layoutFile ? parseAdl(readFileSync(layoutFile, 'utf8'), layoutFile, vocab) : null;
      const data = readData(args.data ?? firstPageIndex(page)?.children.find((c) => c.kind === 'DATA')?.attrs?.source);
      return { ok: true, result: buildPlan({ page, layout, data, project: args.project }) };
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
        serverInfo: { name: 'akuri-adl', version: VERSION },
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
      try {
        const { ok, result } = callTool(params?.name, params?.arguments ?? {});
        reply(id, { content: [{ type: 'text', text: JSON.stringify({ ok, result }, null, 2) }], isError: !ok });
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

export { callTool, TOOLS };
