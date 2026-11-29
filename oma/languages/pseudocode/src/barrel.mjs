import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { builtins } from './builtins.mjs';
import { parseYaml } from './yaml-lite.mjs';

export class BarrelError extends Error {
  constructor(message) {
    super(message);
    this.name = 'BarrelError';
  }
}

function inferRuntime(scriptPath) {
  const ext = path.extname(scriptPath).toLowerCase();
  if (ext === '.py') return 'python3';
  if (ext === '.ts') return 'ts-node';
  return 'node';
}

/** Compiled sibling of a TypeScript tool: tools/<x>.ts -> tools/dist/<x>.js */
function compiledSibling(barrelDir, relPath) {
  if (!relPath.endsWith('.ts')) return null;
  const candidateRel = relPath.replace(/^tools\//, 'tools/dist/').replace(/\.ts$/, '.js');
  const candidate = path.join(barrelDir, candidateRel);
  return existsSync(candidate) ? candidate : null;
}

/**
 * Load a barrel file. Returns the declared tools with their raw entries.
 */
export function loadBarrel(file) {
  const abs = path.resolve(file);
  const dir = path.dirname(abs);
  const raw = parseYaml(readFileSync(abs, 'utf8'));
  const tools = raw.tools && typeof raw.tools === 'object' ? raw.tools : {};
  if (Object.keys(tools).length === 0) {
    throw new BarrelError(`barrel has no tools: ${abs}`);
  }
  return {
    schemaVersion: raw.schemaVersion ?? 1,
    barrel: raw.barrel ?? path.basename(abs),
    catalog: raw.catalog ?? {},
    rules: raw.rules && typeof raw.rules === 'object' ? raw.rules : {},
    dir,
    file: abs,
    tools,
  };
}

/**
 * Resolve a TOOL_ID to a runnable descriptor.
 * @returns {{ id, runtime, command, script, args }}
 */
export function resolveTool(barrel, toolId) {
  const entry = barrel.tools?.[toolId];
  if (!entry) {
    // Fall back to a built-in capability (e.g. check-syntax) so documents are
    // runnable without a barrel. A barrel may still override it.
    if (builtins[toolId]) {
      return { id: toolId, runtime: 'builtin', command: null, script: null, args: [] };
    }
    throw new BarrelError(`TOOL_ID not found in barrel: ${toolId}`);
  }

  const relPath = String(typeof entry === 'string' ? entry : entry.path ?? '');
  if (!relPath) throw new BarrelError(`tool "${toolId}" has no path`);

  const declaredArgs = Array.isArray(entry.args) ? entry.args.map(String) : [];
  const absPath = path.isAbsolute(relPath) ? relPath : path.join(barrel.dir, relPath);
  const compiled = compiledSibling(barrel.dir, relPath);

  let runtime = entry.runtime;
  let command;
  let script = absPath;

  if (runtime) {
    command = runtime === 'python3' ? 'python3' : runtime === 'ts-node' ? 'npx' : 'node';
  } else if (compiled) {
    runtime = 'node';
    command = 'node';
    script = compiled;
  } else {
    runtime = inferRuntime(relPath);
    command = runtime === 'python3' ? 'python3' : runtime === 'ts-node' ? 'npx' : 'node';
  }

  return { id: toolId, runtime, command, script, args: declaredArgs };
}

/**
 * Resolve a RULE_ID to its GATE tool descriptor. A rule is applied by invoking
 * its gate: `INVOKE --rule=<RULE_ID> --action=<create|audit|fix>`.
 * The barrel declares `rules: { <RULE_ID>: <GATE_TOOL_ID> | { gate, actions } }`.
 * @returns {{ id, runtime, command, script, args, rule, gate, actions }}
 */
export function resolveRule(barrel, ruleId) {
  const entry = barrel.rules?.[ruleId];
  if (!entry) throw new BarrelError(`RULE_ID not found in barrel: ${ruleId}`);
  const gate = String(typeof entry === 'string' ? entry : entry.gate ?? '');
  if (!gate) throw new BarrelError(`rule "${ruleId}" has no gate`);
  const descriptor = resolveTool(barrel, gate);
  const actions = typeof entry === 'object' && Array.isArray(entry.actions) ? entry.actions.map(String) : null;
  return { ...descriptor, rule: ruleId, gate, actions };
}
