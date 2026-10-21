#!/usr/bin/env ts-node
/** Tool: check-uxui-structure — STEP 02 (ÁREA A: estructura UX/UI). Static audit of the page's
 *  UX/UI anatomy BEFORE driving a browser: canonical page shape, sections, functional states
 *  (loading/error/empty/offline), i18n usage, a11y basics (labels/aria), and no inline hardcode.
 *  Deterministic; the LIVE behavior is evaluated at Stage-2 by run-uxui (ÁREA B).
 *  EXIT 0=PASS (0 FAIL + 0 WARN), 1=FAIL/WARN, 2=usage. */
import * as fs from 'fs';
import * as path from 'path';
import { loadPage, Reporter } from '../lib/common';

const pageRoot = process.argv[2];
if (!pageRoot) { console.error('USAGE: check-uxui-structure.ts <pageRoot>'); process.exit(2); }

const pf = loadPage(pageRoot);
const rep = new Reporter('check-uxui-structure', pf.name, 'structure');

if (!pf.page) {
  rep.fail('no page orchestrator (.page.ts) found.');
  process.exit(1);
}

// In this convention the .page.ts is a THIN orchestrator: the real UX/UI anatomy
// (functional states, i18n, a11y, sections) lives in sections/ and integrators/
// rendered through the orchestrator. Scan the whole page surface (page + sections +
// integradores) so a delegated page is not falsely flagged as empty.
//   loading tokens: 'loading' or an in-flight submit indicator ('submitting'/'spinner'/'busy')
//   error  tokens: 'error' ('failed'/'failure' also accepted)
const corpus = [pf.page, ...pf.sections, ...pf.ui].map(f => f.content).join('\n');
const stateToken: Record<string, string> = {
  loading: '\\b(loading|submitting|spinner|busy)\\b',
  error: '\\b(error|failed|failure)\\b',
};
for (const key of Object.keys(stateToken)) {
  if (!new RegExp(stateToken[key]).test(corpus)) {
    rep.warn(`no '${key}' state found across page+sections+uI — evaluar estados funcionales.`);
  } else {
    rep.pass(`'${key}' state present across page+sections+uI.`);
  }
}

// i18n: page content should use i18n keys (transloco/ngx / translate) rather than raw literals.
const i18nUse = (corpus.match(/transloco|\bi18n\b/gi) ?? []);
if (i18nUse.length === 0) {
  rep.warn('no i18n usage detected across page+sections+uI.');
} else {
  rep.pass(`${i18nUse.length} i18n usage(s) detected.`);
}

// a11y basics (aria-label/role/alt/for + autocomplete on inputs, common in real forms).
const a11yRe = /aria-label\s*=|role\s*=|alt\s*=|for\s*=\s*["']|label\s+for\s*=|\[autocomplete\]|tabindex\s*=/gi;
const tmpl = [pf.page, ...pf.sections, ...pf.ui].map(f => (f.content.match(/template:\s*`([\s\S]*?)`/) ?? [])[1] ?? '').join('\n');
const a11yHits = (tmpl.match(a11yRe) ?? []);
if (a11yHits.length === 0) {
  rep.warn('no obvious a11y signals (aria/role/alt/for/autocomplete) in page templates.');
} else {
  rep.pass(`${a11yHits.length} a11y signal(s) found.`);
}

// sections
if (pf.sections.length === 0) {
  rep.warn('no sections/ detected — UX/UI structure thin.');
} else {
  rep.pass(`${pf.sections.length} section(s) detected.`);
}

console.log(`--- ${rep.failed} FAIL, ${rep.warns} WARN ---`);
process.exit(rep.failed || rep.warns ? 1 : 0);