/**
 * parse.mjs — turns pseudocode text plus a vocabulary into the IR.
 * Parsing never spawns a process; execution never re-parses text.
 */

export class ParseError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ParseError';
  }
}

function markerInfo(line, vocab) {
  const m = /^#{2,3}\s+/.exec(line);
  if (!m) return null;
  const inner = line.replace(/^#+/, '').trim();
  const head = inner.length ? inner.split(':', 1)[0].split(/\s+/)[0].toUpperCase() : '';
  if (!vocab.markers.includes(head)) return null;
  return { kind: head === 'CHAPTER' ? 'chapter' : 'section', label: inner };
}

function parseArgs(rest) {
  const args = {};
  const positional = [];
  for (const part of rest.split('|')) {
    for (const token of part.trim().split(/\s+/).filter(Boolean)) {
      const m = /^--([^=]+)=(.*)$/.exec(token);
      if (m) args[m[1]] = m[2];
      else positional.push(token);
    }
  }
  if (positional.length) args._positional = positional.join(' ');
  return args;
}

function parseStop(line) {
  const m = /(?:REPORT|--report)=([A-Za-z]+)/i.exec(line);
  if (!m) throw new ParseError(`STOP requires REPORT=<VERDICT>: ${line}`);
  const verdict = m[1].toUpperCase();
  if (verdict !== 'PASS' && verdict !== 'FAIL') {
    throw new ParseError(`STOP verdict must be PASS or FAIL: ${line}`);
  }
  return { kind: 'stop', verdict };
}

function parseInvoke(line) {
  const args = parseArgs(line.slice('INVOKE'.length));
  if (args.rule) return { kind: 'invoke', rule: args.rule, args };
  if (!args.tool) throw new ParseError(`INVOKE requires --tool=<TOOL_ID> or --rule=<RULE_ID>: ${line}`);
  return { kind: 'invoke', tool: args.tool, args };
}

function parseWrite(line) {
  const rest = line.slice('WRITE'.length).trim();
  if (rest.startsWith('--')) {
    const args = parseArgs(rest);
    if (!args.target) throw new ParseError(`WRITE with arguments requires --target=<path>: ${line}`);
    const stmt = { kind: 'write', target: args.target, content: [] };
    if (args.template) stmt.template = args.template;
    return stmt;
  }
  const m = /^([A-Za-z_]+):\s*(.*)$/.exec(rest);
  if (!m) throw new ParseError(`WRITE requires a TYPE or --target: ${line}`);
  const content = m[2].trim() ? [m[2].trim()] : [];
  return { kind: 'write', type: m[1].toUpperCase(), content };
}

function parseAction(text) {
  const s = String(text ?? '').trim();
  if (!s) return null;
  const first = s.split(/\s+/)[0].toUpperCase();
  if (first === 'STOP') return parseStop(s);
  if (first === 'CONTINUE') return { kind: 'continue' };
  if (first === 'INVOKE') return parseInvoke(s);
  if (first === 'WRITE') return parseWrite(s);
  throw new ParseError(`unsupported inline action: ${s}`);
}

function parseStatement(line, number) {
  const fail = (msg) => { throw new ParseError(`line ${number}: ${msg}`); };
  const first = line.split(/\s+/)[0].toUpperCase();
  switch (first) {
    case 'WRITE':
      return parseWrite(line);
    case 'INVOKE':
      return parseInvoke(line);
    case 'READ': {
      const args = parseArgs(line.slice('READ'.length));
      if (!args.target) fail('READ requires --target=<path or SECTION id>');
      return { kind: 'read', target: args.target };
    }
    case 'LOOP': {
      const m = /^LOOP\s+over\s+(.+)$/i.exec(line);
      if (!m) fail("LOOP must be 'LOOP over <list>'");
      return { kind: 'loop', over: m[1].trim() };
    }
    case 'IF': {
      const m = /^IF\s+(.+?)\s+THEN\b\s*(.*)$/i.exec(line);
      if (!m) fail('IF must contain THEN');
      return { kind: 'if', condition: m[1].trim(), action: parseAction(m[2]) };
    }
    case 'ELSE': {
      const m = /^ELSE\b\s*(.*)$/i.exec(line);
      return { kind: 'else', action: parseAction(m[1]) };
    }
    case 'STOP':
      return parseStop(line);
    case 'CONTINUE':
      return { kind: 'continue' };
    case 'END':
      return { kind: 'end' };
    default:
      fail(`unknown verb ${first}`);
      return null;
  }
}

function build(tokens) {
  const root = [];
  const stack = [];
  // An inline conditional (`IF c THEN a` / `ELSE b`, no inner lines) does not
  // open a block: the optional ELSE on the next line attaches to it.
  let pendingInlineIf = null;
  const currentList = () => {
    if (!stack.length) return root;
    const frame = stack[stack.length - 1];
    if (frame.kind === 'if') return frame.node.mode === 'else' ? frame.node.else : frame.node.then;
    return frame.node.body;
  };

  for (const token of tokens) {
    if (token.kind !== 'else') pendingInlineIf = null;

    if (token.kind === 'if') {
      const node = { kind: 'if', condition: token.condition, then: [], else: [] };
      currentList().push(node);
      if (token.action) {
        node.then.push(token.action);
        pendingInlineIf = node;
      } else {
        node.mode = 'then';
        stack.push({ kind: 'if', node });
      }
      continue;
    }
    if (token.kind === 'else') {
      if (pendingInlineIf) {
        if (token.action) pendingInlineIf.else.push(token.action);
        pendingInlineIf = null;
        continue;
      }
      const frame = stack[stack.length - 1];
      if (!frame || frame.kind !== 'if') throw new ParseError('ELSE without a matching IF');
      frame.node.mode = 'else';
      if (token.action) frame.node.else.push(token.action);
      continue;
    }
    if (token.kind === 'end') {
      const frame = stack.pop();
      if (!frame) throw new ParseError('END without an open block');
      delete frame.node.mode;
      continue;
    }
    if (token.kind === 'loop') {
      const node = { kind: 'loop', over: token.over, body: [] };
      currentList().push(node);
      stack.push({ kind: 'loop', node });
      continue;
    }
    currentList().push(token);
  }
  if (stack.length) throw new ParseError('unclosed block: missing END');
  return root;
}

function trimBlankEdges(content) {
  const out = content.slice();
  while (out.length && out[0].trim() === '') out.shift();
  while (out.length && out[out.length - 1].trim() === '') out.pop();
  return out;
}

/**
 * Parse pseudocode text into an IR program.
 * @param {string} text
 * @param {{verbs:string[],types:string[],markers:string[],flow:string[]}} vocab
 * @param {string} [source]
 */
export function parsePseudocode(text, vocab, source = '<inline>') {
  const lines = String(text).split(/\r?\n/);
  const cleaned = [];
  let inFrontmatter = false;
  let inFence = false;
  let first = true;

  for (let i = 0; i < lines.length; i += 1) {
    const raw = lines[i];
    const stripped = raw.trim();
    if (first) {
      first = false;
      if (stripped === '---') { inFrontmatter = true; continue; }
    }
    if (inFrontmatter) {
      if (stripped === '---') inFrontmatter = false;
      continue;
    }
    // Fenced code blocks are LITERAL content: never parsed as pseudocode.
    if (stripped.startsWith('```')) { inFence = !inFence; continue; }
    if (inFence) continue;
    if (stripped === '') continue;
    cleaned.push({ line: stripped, number: i + 1 });
  }

  const hasMarkers = cleaned.some(({ line }) => markerInfo(line, vocab) !== null);
  let started = !hasMarkers;
  const markers = [];
  const tokens = [];
  let pendingWrite = null;

  const flush = () => {
    if (pendingWrite) {
      pendingWrite.content = trimBlankEdges(pendingWrite.content);
      tokens.push(pendingWrite);
      pendingWrite = null;
    }
  };

  for (const { line, number } of cleaned) {
    if (line.startsWith('#')) {
      const marker = markerInfo(line, vocab);
      if (marker) {
        flush();
        markers.push(marker);
        started = true;
        continue;
      }
      if (!started) continue;
      if (pendingWrite) { pendingWrite.content.push(line); continue; }
      throw new ParseError(`line ${number}: heading outside any WRITE block: ${line}`);
    }

    if (!started) continue;

    const firstToken = line.split(/\s+/)[0].toUpperCase();
    const isStatementStart = vocab.verbs.includes(firstToken) || vocab.flow.includes(firstToken);

    if (isStatementStart) {
      flush();
      const stmt = parseStatement(line, number);
      if (stmt.kind === 'write') pendingWrite = stmt;
      else tokens.push(stmt);
      continue;
    }

    if (pendingWrite) pendingWrite.content.push(line);
    else throw new ParseError(`line ${number}: content outside any WRITE block: ${line}`);
  }
  flush();

  return { schemaVersion: 1, source, markers, body: build(tokens) };
}
