#!/usr/bin/env ts-node
/** Tool: check-no-double-write — STEP 02 (UX/UI, transversal). Enforces the NO-DOUBLE-WRITE UX
 *  rule at the page level: a form must NOT ask for a "Confirm password" (or any duplicate field
 *  pattern); labels/options must not be declared twice across FILES (single source of truth).
 *  Comments are stripped so doc prose mentioning the rule does not raise a false positive.
 *  EXIT 0=PASS, 1=FAIL/WARN, 2=usage. */
import * as path from 'path';
import { loadPage, walk, read, Reporter } from '../lib/common';

const pageRoot = process.argv[2];
if (!pageRoot) { console.error('USAGE: check-no-double-write.ts <pageRoot>'); process.exit(2); }

const pf = loadPage(pageRoot);
const rep = new Reporter('check-no-double-write', pf.name, 'structure');

const files = [
  ...(pf.page ? [pf.page] : []),
  ...pf.sections,
  ...walk(pageRoot, ['.html']).map(f => ({ rel: f, content: read(f) })),
];

/** Strip line comments (//) and block comments (/* *​/), and HTML comments, before matching. */
function stripComments(src: string): string {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, '') // block
    .replace(/^\s*\/\/.*$/gm, '')     // full-line //
    .replace(/<!--[\s\S]*?-->/g, ''); // html
}

// 1) Forbidden "Confirm password" duplicate field pattern (only in CODE, not comments).
const allCode = files.map(f => stripComments(f.content)).filter(Boolean).join('\n');
const confirm = /confirm[\s-]*password|password[\s-]*confirm|repite[\s-]?(la\s*)?contraseña|confirma[\s-]?tu\s*contraseña/gi;
if (confirm.test(allCode)) {
  rep.fail('"confirm password" duplicate-field pattern found in code — forbidden (no double-write).');
} else {
  rep.pass('no double-write "confirm password" pattern found in code.');
}

// 2) Duplicate UX text key (label/placeholder/title) across DISTINCT files.
const seen = new Map<string, Set<string>>();
for (const f of files) {
  const re = /(?:i18n|label|placeholder|title)\s*[:=]\s*['"](\S+)['"]/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(f.content))) {
    const v = m[1];
    if (!seen.has(v)) seen.set(v, new Set());
    seen.get(v)!.add(path.basename(f.rel));
  }
}
for (const [v, fileSet] of seen) {
  if (fileSet.size > 1) {
    rep.warn(`UX text '${v}' declared in ${fileSet.size} files (${[...fileSet].join(', ')}) — single source of truth (no double-write).`);
  }
}

console.log(`--- ${rep.failed} FAIL, ${rep.warns} WARN ---`);
process.exit(rep.failed || rep.warns ? 1 : 0);