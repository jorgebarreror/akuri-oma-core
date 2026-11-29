/**
 * checksyntax.mjs — the reference validator of the akuri-oma pseudocode
 * GRAMMAR. This module is the single implementation of `check-syntax`:
 * akuri-oma-system (A1) and every other consumer INVOKE it (CLI or MCP); they
 * do not ship their own. The vocabulary is loaded from `--vocab`.
 *
 * When an external checker is supplied with `--checker`, the engine delegates
 * to it instead (see audit.mjs).
 */

function classify(stripped, vocab) {
  const marker = /^#{2,3}\s+/.exec(stripped);
  if (marker) {
    const inner = stripped.replace(/^#+/, '').trim();
    const head = inner.length ? inner.split(':', 1)[0].split(/\s+/)[0] : '';
    if (vocab.markers.includes(head.toUpperCase())) return { kind: 'marker', value: head.toUpperCase() };
  }
  const tokens = stripped.split(/\s+/);
  if (tokens.length && vocab.verbs.includes(tokens[0])) return { kind: 'verb', value: tokens[0] };
  if (tokens.length && vocab.flow.includes(tokens[0])) return { kind: 'flow', value: tokens[0] };
  return { kind: 'content', value: null };
}

/**
 * @returns {{ ok: boolean, failures: string[], message: string }}
 */
export function checkSyntaxText(text, vocab) {
  const lines = String(text).split(/\r?\n/);
  const failures = [];
  let inPseudocode = false;
  let openWrite = false;
  let inFence = false;
  let inFrontmatter = false;
  let first = true;

  for (let idx = 0; idx < lines.length; idx += 1) {
    const number = idx + 1;
    const stripped = lines[idx].trim();

    if (first) {
      first = false;
      if (stripped === '---') { inFrontmatter = true; continue; }
    }
    if (inFrontmatter) {
      if (stripped === '---') inFrontmatter = false;
      continue;
    }
    if (!stripped) continue;

    // Fenced code blocks are LITERAL content: exempt from the GRAMMAR.
    if (stripped.startsWith('```')) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const { kind, value } = classify(stripped, vocab);

    if (stripped.startsWith('#')) {
      if (kind === 'marker') {
        inPseudocode = true;
        openWrite = false;
        continue;
      }
      if (!inPseudocode) continue;
      if (kind === 'content' && !openWrite) {
        failures.push(`${number}: heading outside any WRITE block: ${stripped}`);
      }
      continue;
    }

    if (!inPseudocode) continue;

    if (kind === 'verb') {
      openWrite = false;
      if (value === 'WRITE') {
        const rest = stripped.slice('WRITE '.length);
        const tokens = rest.split(/\s+/).filter(Boolean);
        const head = tokens.length ? tokens[0].replace(/:$/, '') : '';
        if (head && vocab.types.includes(head)) {
          openWrite = true;
          continue;
        }
        if (tokens.some((t) => t.startsWith('--target='))) {
          openWrite = true;
          continue;
        }
        failures.push(`${number}: WRITE without a valid TYPE or --target: ${stripped}`);
        continue;
      }
      if (value === 'LOOP') {
        if (!/^LOOP\s+over\s+\S+/.test(stripped)) {
          failures.push(`${number}: LOOP must be 'LOOP over <list>': ${stripped}`);
        }
        continue;
      }
      if (value === 'IF') {
        if (!stripped.includes('THEN')) {
          failures.push(`${number}: IF must contain THEN: ${stripped}`);
        }
        continue;
      }
      continue;
    }

    if (kind === 'flow') {
      openWrite = false;
      continue;
    }

    if (kind === 'content' && !openWrite) {
      failures.push(`${number}: content outside any WRITE block: ${stripped}`);
    }
  }

  if (failures.length) {
    return { ok: false, failures, message: 'FAIL: invalid pseudocode lines' };
  }
  return { ok: true, failures: [], message: 'PASS: all pseudocode lines follow the akuri-oma GRAMMAR.' };
}
