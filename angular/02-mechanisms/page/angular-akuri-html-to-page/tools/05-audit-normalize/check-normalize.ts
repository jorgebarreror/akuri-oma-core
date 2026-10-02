#!/usr/bin/env ts-node
/**
 * Tool: check-normalize — rule DOMAIN: normalize (protocol route `existing-page`, FASE 2).
 * "Normalizing an existing page must NOT lose a key element: every visible text, event
 *  handler, state member, id, business import and area class recorded by analyze-source
 *  still exists in the OUTPUT, every section keeps its preserved markup, and no section
 *  template carries an orphan control-flow guard (@else without its @if)."
 * USAGE: ts-node check-normalize.ts <pageRoot>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage
 */
import * as fs from 'fs';
import * as path from 'path';
import { Reporter, usage, walk } from '../lib/common';

const arg0 = process.argv[2];
if (!arg0) usage('check-normalize');
const pageRoot = path.resolve(arg0);
const rep = new Reporter('check-normalize', path.basename(pageRoot), 'normalize');

const invPath = path.join(pageRoot, 'docs', 'proposal', 'source.inventory.json');
if (!fs.existsSync(invPath)) {
  rep.fail('docs/proposal/source.inventory.json ausente. Ejecutar analyze-source primero.');
  process.exit(1);
}
const inv = JSON.parse(fs.readFileSync(invPath, 'utf8')) as {
  texts: string[]; handlers: string[]; stateMembers: string[]; ids: string[];
  businessImports: { name: string; from: string }[];
  areas: { name: string; classes: string }[];
  sections: { id: string; file: string; texts: string[] }[];
};

const norm = (s: string): string => s.replace(/\s+/g, ' ').trim();
const isSource = (f: string): boolean => !f.includes(`${path.sep}docs${path.sep}`);
const outputs = walk(pageRoot, ['.ts']).filter(isSource);

/** The `template: \`…\`` literal of a component (backslash-escaped backticks respected). */
function templateOf(file: string): string {
  const src = fs.readFileSync(file, 'utf8');
  const m = /template:\s*`/.exec(src);
  if (!m) return '';
  let out = '';
  for (let i = m.index + m[0].length; i < src.length; i++) {
    if (src[i] === '\\') { out += src[i + 1] ?? ''; i++; continue; }
    if (src[i] === '`') break;
    out += src[i];
  }
  return out;
}

const templates = outputs.map(f => ({ file: f, text: templateOf(f) })).filter(t => t.text);
if (!templates.length) rep.fail('Ningún template de salida en la página.');
const host = templates.find(t => t.file.includes('.universal.integrator.'));
const hostTpl = norm(host ? host.text : '');
const allTemplates = templates.map(t => norm(t.text)).join('\n');

// ---------------------------------------------------------------------------
// 1. per-section preserved markup — the section owns its own texts
// ---------------------------------------------------------------------------
let sectionsOk = 0;
for (const s of inv.sections) {
  const file = outputs.find(f => f.endsWith(`-${s.id}.section.ts`));
  if (!file) { rep.fail(`Sección '${s.id}' sin salida sections/*-${s.id}.section.ts.`, s.file); continue; }
  sectionsOk++;
  const tpl = norm(templateOf(file));
  const missing = (s.texts ?? []).filter(t => t && !tpl.includes(norm(t)));
  for (const t of missing) rep.fail(`Sección '${s.id}': perdió el texto "${t}".`, file);
  const guard = tpl.slice(0, 80);
  if (/^@(else|empty|case|default)\b/.test(guard)) {
    rep.fail(`Sección '${s.id}': el template empieza con un guard huérfano (${guard.slice(0, 30)}…) — no compila.`, file);
  }
}
if (sectionsOk === inv.sections.length && inv.sections.length) rep.pass(`${sectionsOk} sección(es) con su marcado preservado.`);

// ---------------------------------------------------------------------------
// 2. global key elements — texts, handlers, state members, ids, business imports
// ---------------------------------------------------------------------------
const lost = (label: string, items: string[], hay: string, hint: (x: string) => string): number => {
  const missing = items.filter(x => x && !hay.includes(norm(x)));
  for (const x of missing) rep.fail(`${label} perdido: ${hint(x)}`);
  return items.length - missing.length;
};

const tOk = lost('Texto', inv.texts, allTemplates, (x) => `"${x}"`);
if (tOk === inv.texts.length) rep.pass(`${tOk}/${inv.texts.length} textos presentes en los templates de salida.`);
/** inventory stores `click="expr"`; the template writes `(click)="expr"`. */
const handlerForm = (h: string): string => {
  const m = /^([a-z]+)="([\s\S]*)"$/.exec(h);
  return m ? `(${m[1]})="${m[2]}"` : h;
};
const hOk = lost('Handler', inv.handlers.map(handlerForm), allTemplates, (x) => x);
if (hOk === inv.handlers.length) rep.pass(`${hOk}/${inv.handlers.length} handlers presentes.`);
const mOk = lost('Miembro de estado', inv.stateMembers, allTemplates, (x) => `state.${x}`);
if (mOk === inv.stateMembers.length) rep.pass(`${mOk}/${inv.stateMembers.length} miembros de estado referenciados.`);
const iOk = lost('Id', inv.ids, allTemplates, (x) => x);
if (iOk === inv.ids.length) rep.pass(`${iOk}/${inv.ids.length} ids presentes.`);

const allSource = outputs.map(f => fs.readFileSync(f, 'utf8')).join('\n');
const bOk = inv.businessImports.filter(b => allSource.includes(`import { ${b.name}`)).length;
if (bOk === inv.businessImports.length) rep.pass(`${bOk}/${inv.businessImports.length} servicios/contracts de negocio conservados.`);
else for (const b of inv.businessImports) if (!allSource.includes(`import { ${b.name}`)) rep.fail(`Import de negocio perdido: ${b.name}.`);

// ---------------------------------------------------------------------------
// 3. area chrome — the classes on the source's area containers survive in the host
// ---------------------------------------------------------------------------
if (host) {
  let aOk = 0;
  for (const a of inv.areas) {
    if (!a.classes) continue;
    if (hostTpl.includes(a.classes)) aOk++;
    else rep.fail(`Clase del área '${a.name}' perdida en el integrador: "${a.classes}".`, host.file);
  }
  rep.pass(`${aOk}/${inv.areas.filter(a => a.classes).length} clases de área presentes.`);
} else {
  rep.fail('Sin integrador (* .universal.integrator.ts) en la salida.');
}

// ---------------------------------------------------------------------------
// 4. balanced control flow — a section template must open and close what it guards
// ---------------------------------------------------------------------------
for (const t of templates) {
  let depth = 0, neg = false;
  for (const ch of t.text) {
    if (ch === '{') depth++;
    else if (ch === '}') { depth--; if (depth < 0) neg = true; }
  }
  if (neg || depth !== 0) rep.fail(`Llaves de control de flujo desbalanceadas (${depth >= 0 ? '+' : ''}${depth}).`, t.file);
}

process.exit(rep.failed ? 1 : 0);
