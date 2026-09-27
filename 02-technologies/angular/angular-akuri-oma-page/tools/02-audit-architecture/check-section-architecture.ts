#!/usr/bin/env ts-node
/**
 * Tool: check-section-architecture — rule sections (DOMAIN: structure — ÁREA A)
 * "sections/ exists with ≥ 1 *.section.ts AND a barrel index.ts; every section injects only
 *  framework (FormBuilder, Router, TranslocoService); every selector used in the template has
 *  its file in sections/ (no orphans)."
 * USAGE: ts-node check-section-architecture.ts <pageRoot>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage
 */
import * as path from 'path';
import { Reporter, loadPage, usage } from '../lib/common';

const arg = process.argv[2];
if (!arg) usage('check-section-architecture');
const pf = loadPage(arg);
const rep = new Reporter('check-section-architecture', pf.name, 'structure');

if (pf.sections.length === 0) {
  rep.fail('sections/ sin archivos *.section.ts.');
  process.exit(1);
}
rep.pass(`${pf.sections.length} section(s) encontradas.`);

const underSections = pf.sections.filter(s => /\/sections\//.test(s.rel));
const barrel = underSections.find(s => /index\.ts$/.test(s.rel) || /barrel\.ts$/.test(s.rel));
if (!barrel) {
  rep.fail('sections/ carece de barrel index.ts.');
} else rep.pass('Barrel index.ts present.');

for (const s of underSections.filter(s => !/index\.ts$/.test(s.rel) && !/barrel\.ts$/.test(s.rel))) {
  if (/constructor\s*\(\s*private\s+\w*(Service|State)\b/.test(s.content)) {
    rep.warn(`La section '${path.basename(s.rel)}' inyecta servicios de negocio.`, s.rel);
  }
}

const NATIVE = new Set(['a', 'br', 'button', 'div', 'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'hr', 'img', 'input', 'label', 'li', 'main', 'nav', 'ol', 'p', 'section', 'select', 'span',
  'strong', 'table', 'tbody', 'td', 'textarea', 'th', 'thead', 'tr', 'ul']);

const template = (pf.page?.content ?? '');
// Only scan the `template:` / 'template:' block of the page .ts, NOT the whole file
// (the inline template lives here; strings like pageMetadata 'layout:' are code, not markup).
const tplBlock = template.includes('template:')
  ? (template.slice(template.indexOf('template:')))
  : template;
const selectors = Array.from(tplBlock.matchAll(/<([a-z][a-z0-9-]*)>/g)).map(m => m[1])
  .filter(sel => !sel.includes('layout') && !NATIVE.has(sel));
const knownFiles = underSections.map(s => path.basename(s.rel).replace(/\.ts$/, ''));
const orphans = selectors.filter(sel => !knownFiles.some(k => k.includes(sel)) && sel !== 'router-outlet');
if (orphans.length > 0) {
  rep.warn(`Selectores sin archivo en sections/: ${[...new Set(orphans)].join(', ')}.`, pf.page?.rel);
} else rep.pass('Toda sección usada tiene su archivo (sin huérfanos).');

process.exit(rep.failed ? 1 : 0);