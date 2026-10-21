#!/usr/bin/env ts-node
/**
 * Tool: check-section-content-origin — rule content-origin (DOMAIN: structure — ÁREA A)
 * "Each section's content has a declared origin: HARDCODED-LITERAL, HARDCODED-ELEMENT,
 *  DS-PREFAB (fed/unfed), TRANSLATABLE|NO-i18n, STATE-DRIVEN. A section that shows
 *  user-visible text without i18n is a WARNING; a fed-less DS-PREFAB is an INFO."
 * USAGE: ts-node check-section-content-origin.ts <pageRoot>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage
 */
import * as path from 'path';
import { Reporter, loadPage, usage } from '../lib/common';

const arg = process.argv[2];
if (!arg) usage('check-section-content-origin');
const pf = loadPage(arg);
const rep = new Reporter('check-section-content-origin', pf.name, 'structure');

const underSections = pf.sections.filter(s => /\/sections\//.test(s.rel) && !/index\.ts$/.test(s.rel) && !/barrel\.ts$/.test(s.rel));
if (underSections.length === 0) {
  rep.info('Sin secciones que inventariar.');
  process.exit(0);
}

for (const s of underSections) {
  const c = s.content;
  const tags: string[] = [];
  const templates = Array.from(c.matchAll(/template:\s*`([\s\S]*?)`/g)).map(m => m[1]).join('\n');

  if (/template:\s*`/.test(c)) {
    if (templates.trim()) {
      const prefabs = Array.from(templates.matchAll(/<ds-[a-z-]+/g)).map(m => m[0]);
      if (prefabs.length) {
        tags.push('ds-prefab');
        for (const p of [...new Set(prefabs)]) {
          const pTag = p.slice(1);
          if (!templates.includes(`[${pTag.replace(/^ds-/, '')}]`) && !/\b(feed|data|items|content)\b/.test(templates.split('\n').find(l => l.includes(p)) || '')) {
            rep.info(`DS-PREFAB ${p} podría no estar alimentado (@Input) en ${path.basename(s.rel)}.`);
          }
        }
      }
      const text = templates.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
      if (text.length > 0 && !/t\.\(['"]|translate\.get|transloco/.test(c)) tags.push('hardcoded-literal');
      if (/\[\w+\]/.test(templates) || /\b@Input\b/.test(c)) tags.push('state-driven');
    }
  }

  if (/\bTranslocoService\b|transloco/.test(c)) tags.push('translatable');
  const hasI18n = Object.keys(pf.i18n).length > 0;
  if (tags.includes('hardcoded-literal') && !tags.includes('translatable') && !hasI18n) {
    rep.warn(`Sections '${path.basename(s.rel)}' muestra texto de usuario SIN i18n (determinar traducibilidad).`, s.rel);
  }
  rep.pass(`SECTION ${path.basename(s.rel).replace(/\.section\.ts$/, '')} → origin: ${tags.join(', ') || '(sin tags)'}.`);
}

process.exit(rep.failed ? 1 : 0);