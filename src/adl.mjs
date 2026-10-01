// adl.mjs — Akuri Design Language: parser and semantic tree.
//
// ADL segments a page linguistically and semantically so every block can be
// authored, reviewed and converted in isolation. It is line-oriented (like the
// akuri-oma pseudocode language): `DIRECTIVE <name> | key=value …`, blocks close
// with `END`. Authoring is outside-in: a container skeleton first, then bodies.
//
// The words are loaded from the vocabulary (`02-language/vocab.base.yaml`); the
// parent rules below are structural and never come from a vocab file.

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadVocab } from './vocab.mjs';

const ENGINE_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const DEFAULT_VOCAB_FILE = path.join(ENGINE_ROOT, '02-language', 'vocab.base.yaml');
export const DEFAULT_VOCAB = loadVocab(DEFAULT_VOCAB_FILE);

// Structural rule: which block kinds may contain which. Independent of the words.
export const ALLOWED_PARENT = {
  AREA: ['PAGE', 'LAYOUT', 'AREA', 'CONTAINER', 'SECTION'],
  CONTAINER: ['PAGE', 'AREA', 'CONTAINER', 'SECTION'],
  // BLOCK = a full-width container that groups ROWs; ROW groups the sections (cols).
  BLOCK: ['PAGE', 'LAYOUT', 'AREA', 'CONTAINER', 'SECTION'],
  ROW: ['PAGE', 'LAYOUT', 'AREA', 'BLOCK', 'CONTAINER', 'SECTION'],
  SECTION: ['AREA', 'CONTAINER', 'SECTION', 'ROW'],
  SUBSECTION: ['SECTION', 'SUBSECTION'],
  CONTENT: ['SECTION', 'SUBSECTION'],
  COMPONENT: ['SECTION', 'SUBSECTION'],
};

// Root blocks: exactly one root block per file (LAYOUT or PAGE in the base vocab).
export const DEFAULT_ROOTS = ['LAYOUT', 'PAGE'];

function parseAttrs(raw) {
  const attrs = {};
  if (!raw) return attrs;
  for (const part of raw.split('|')) {
    const chunk = part.trim();
    if (!chunk) continue;
    const at = chunk.indexOf('=');
    if (at < 0) {
      attrs[chunk] = true;
      continue;
    }
    attrs[chunk.slice(0, at).trim()] = chunk.slice(at + 1).trim();
  }
  return attrs;
}

export function parseAdl(text, file = '<adl>', vocab = DEFAULT_VOCAB) {
  const blocks = new Set(vocab.blocks);
  const leaves = new Set(vocab.leaves);
  const directives = new Set(vocab.directives);
  const flow = new Set(vocab.flow);
  const roots = new Set(vocab.roots?.length ? vocab.roots : DEFAULT_ROOTS);

  const errors = [];
  const lines = String(text).split(/\r?\n/);
  const root = { kind: 'DOC', name: '', attrs: {}, children: [], file, line: 0 };
  const stack = [root];

  lines.forEach((raw, idx) => {
    const lineNo = idx + 1;
    const line = raw.replace(/(^|\s)#.*$/, '').trim();
    if (!line) return;

    if (flow.has(line)) {
      if (stack.length === 1) errors.push(`line ${lineNo}: ${line} without an open block`);
      else stack.pop();
      return;
    }

    const attrStart = line.indexOf('|');
    const head = (attrStart >= 0 ? line.slice(0, attrStart) : line).trim();
    const attrs = parseAttrs(attrStart >= 0 ? line.slice(attrStart + 1) : '');
    const headMatch = /^(\S+)(?:\s+(\S+))?/.exec(head);
    const verb = headMatch[1].toUpperCase();
    const name = headMatch[2] ?? '';
    const parent = stack[stack.length - 1];

    if (roots.has(verb)) {
      if (parent.kind !== 'DOC') {
        errors.push(`line ${lineNo}: ${verb} must be a root block (inside ${parent.kind})`);
      }
      const node = { kind: verb, name, attrs, children: [], line: lineNo, file };
      parent.children.push(node);
      stack.push(node);
      return;
    }

    if (blocks.has(verb)) {
      const allowed = ALLOWED_PARENT[verb] ?? [];
      if (!allowed.includes(parent.kind)) {
        errors.push(`line ${lineNo}: ${verb} cannot live inside ${parent.kind}`);
      }
      const node = { kind: verb, name, attrs, children: [], line: lineNo, file };
      parent.children.push(node);
      stack.push(node);
      return;
    }

    if (leaves.has(verb)) {
      const allowed = ALLOWED_PARENT[verb] ?? [];
      if (!allowed.includes(parent.kind)) {
        errors.push(`line ${lineNo}: ${verb} cannot live inside ${parent.kind} (nothing exists outside a section)`);
      }
      parent.children.push({ kind: verb, name, attrs, children: [], line: lineNo, file });
      return;
    }

    if (directives.has(verb)) {
      parent.children.push({ kind: verb, name, attrs, children: [], line: lineNo, file, directive: true });
      return;
    }

    errors.push(`line ${lineNo}: unknown directive '${verb}'`);
  });

  if (stack.length > 1) {
    errors.push(`unterminated block: ${stack.slice(1).map((n) => n.kind).join(' > ')} (missing END)`);
  }

  assignAddresses(root, errors);
  const docType = detectDocType(root, errors, [...roots]);
  return { root, errors, docType, vocab };
}

function assignAddresses(root, errors) {
  const seen = new Set();
  const walk = (node) => {
    for (const child of node.children) {
      if (child.kind === 'DOC' || child.directive) {
        walk(child);
        continue;
      }
      const id = child.attrs.as || `[${child.kind.toLowerCase()}${child.name ? `:${child.name}` : ''}]`;
      if (seen.has(id)) errors.push(`duplicate address '${id}' (line ${child.line})`);
      child.address = id;
      seen.add(id);
      walk(child);
    }
  };
  walk(root);
}

function detectDocType(root, errors, roots = DEFAULT_ROOTS) {
  const counts = {};
  for (const kind of roots) counts[kind] = root.children.filter((c) => c.kind === kind).length;
  const total = roots.reduce((n, kind) => n + counts[kind], 0);
  if (total === 0) {
    errors.push(`ADL file declares neither ${roots.join(' nor ')}`);
    return 'unknown';
  }
  if (total > 1) {
    const found = roots.map((k) => `${counts[k]} ${k.toLowerCase()}`).join(' + ');
    errors.push(`a file declares exactly one ${roots.join(' or one ')} (found ${found})`);
  }
  const declared = roots.filter((k) => counts[k] > 0);
  if (declared.length > 1) errors.push(`a file cannot declare both ${roots.join(' and ')}`);
  const first = declared[0] ?? 'unknown';
  return first.toLowerCase();
}

// ── Tree ──────────────────────────────────────────────────────────────────────

export function treeLines(node, depth = 0) {
  const out = [];
  for (const child of node.children) {
    if (child.kind === 'DOC') {
      out.push(...treeLines(child, depth));
      continue;
    }
    const label = child.name ? `${child.kind} ${child.name}` : child.kind;
    const extra = child.address ? `  ${child.address}` : '';
    out.push(`${'  '.repeat(depth)}${label}${extra}`);
    out.push(...treeLines(child, depth + 1));
  }
  return out;
}

export function collectBinds(node, acc = []) {
  for (const child of node.children) {
    if (child.attrs?.bind) acc.push(child.attrs.bind);
    collectBinds(child, acc);
  }
  return acc;
}
