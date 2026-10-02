#!/usr/bin/env ts-node
/**
 * Builder: analyze-source — FASE 1 of the `existing-page` route (ANALYZE + PROPOSAL).
 * en: Deterministically analyzes an ALREADY EXISTING Angular page (one that is not well
 *     built), splits its inline template into canonical areas/sections while preserving
 *     the markup VERBATIM, and writes under <pageRoot>/:
 *       docs/source/template.raw.html      — the template as it is today (for humans)
 *       docs/source/template.extracted.html — the semantic split the analyzer consumes
 *       docs/source/sections/<id>.html      — the preserved markup emitted in FASE 2
 *       docs/proposal/source.inventory.json — the KEY ELEMENTS the output must not lose
 *       docs/proposal/integration.plan.json — the plan (protocol phase 1)
 *       docs/proposal/proposal.md           — the human proposal
 *     No page code is generated here: normalization is FASE 2 (build-html-page).
 * es: Analiza una página Angular ya existente (mal construida), la parte en áreas y
 *     secciones canónicas preservando el marcado, e inventaría los elementos clave.
 *     No genera código: la normalización es la FASE 2.
 * USAGE: ts-node analyze-source.ts --page-file <abs .page.ts> --module-root <abs>
 *          --design-system <abs> [--page <kebab>] [--layout=main-layout] [--route=...]
 *          [--action=create|fix|audit]
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';
import { applyArtifact, arg, ensureDir, finish, json, toolAction } from '../../../lib/tsgen';
import { buildPlan, renderProposal } from '../../../lib/analyze';
import { buildInventory, inventoryPath, readSourcePage, renderExtracted, sectionsDir, sourceDir, splitSource, textsOf } from '../../../lib/source';

const argv = process.argv.slice(2);
const action = toolAction(argv);
const pageFileArg = arg(argv, 'page-file');
const pageDirArg = arg(argv, 'page-dir');
const moduleRoot = arg(argv, 'module-root');
const designSystem = arg(argv, 'design-system');
const pageArg = arg(argv, 'page');
const layout = arg(argv, 'layout') || 'main-layout';
const route = arg(argv, 'route');

/** Resolves the incoming .page.ts from --page-file or --page-dir. */
function resolveSource(): string {
  if (pageFileArg) return path.resolve(pageFileArg);
  if (pageDirArg) {
    const dir = path.resolve(pageDirArg);
    const hits = fs.readdirSync(dir).filter((f) => f.endsWith('.ts') && !f.endsWith('.spec.ts'));
    const pageFile = hits.find((f) => f.endsWith('.page.ts')) || hits[0];
    if (pageFile) return path.join(dir, pageFile);
  }
  return '';
}

const resolved = resolveSource();
if (!resolved || !moduleRoot || !designSystem) {
  console.error('USAGE: analyze-source.ts --page-file <abs .page.ts> | --page-dir <abs dir> --module-root <abs> --design-system <abs> [--page <kebab>] [--layout=main-layout] [--route=...] [--action=create|fix|audit]');
  process.exit(1);
}
if (!fs.existsSync(resolved)) {
  console.error(`ERROR: no existe la página fuente '${resolved}'.`);
  process.exit(1);
}

const page = pageArg || path.basename(resolved).replace(/\.page\.ts$/, '').replace(/\.ts$/, '');
const pageDir = path.join(moduleRoot, 'pages', page);
// `.ts.txt`: the app's tsconfig compiles `src/**/*.ts`, so a real .ts snapshot would be type-checked against the OUTPUT.
const snapshotFile = path.join(sourceDir(pageDir), 'original.page.ts.txt');
/** Once normalized the live page IS the artifact: re-analysis must read the SNAPSHOT. */
let sourceFile = resolved;
if (fs.existsSync(snapshotFile) && path.resolve(resolved) === path.resolve(path.join(pageDir, `${page}.page.ts`))) {
  console.log(`INFO: la página ya fue normalizada; se analiza el snapshot ${snapshotFile}.`);
  sourceFile = snapshotFile;
}
const src = readSourcePage(sourceFile);
// first contact: keep a pristine copy of the incoming page (never overwritten)
if (!fs.existsSync(snapshotFile)) {
  ensureDir(path.dirname(snapshotFile));
  fs.writeFileSync(snapshotFile, src.raw, 'utf8');
  console.log(`SNAPSHOT: ${snapshotFile}`);
}
// from now on the snapshot IS the source of truth: record it so run 1 and run 2 agree
src.file = snapshotFile;
if (!src.template) {
  console.error(`ERROR: '${sourceFile}' no tiene template inline (template: \`…\`); no se puede analizar.`);
  process.exit(1);
}

const { areas, blocks } = splitSource(src.template);
if (!blocks.length) {
  console.error(`ERROR: no se detectaron bloques en el template de '${sourceFile}'.`);
  process.exit(1);
}

const title = src.header.page || page;
const extracted = renderExtracted(title, 'es', areas, blocks);

let ok = true;
// Derived source artifacts: always refresh so re-analysis is never silently skipped.
ok = applyArtifact('fix', path.join(sourceDir(pageDir), 'template.raw.html'), src.template) && ok;
ok = applyArtifact('fix', path.join(sourceDir(pageDir), 'template.extracted.html'), extracted) && ok;

// per-section preserved markup (what FASE 2 emits verbatim) — prune stale ones
const secDir = sectionsDir(pageDir);
ensureDir(secDir);
const wanted = new Set<string>();
for (const b of blocks) {
  wanted.add(`${b.id}.html`);
  ok = applyArtifact('fix', path.join(secDir, `${b.id}.html`), b.html) && ok;
}
for (const f of fs.readdirSync(secDir)) if (f.endsWith('.html') && !wanted.has(f)) { fs.unlinkSync(path.join(secDir, f)); console.log(`PRUNE: docs/source/sections/${f}`); }

const plan = buildPlan({ inputPath: path.join(sourceDir(pageDir), 'template.extracted.html'), moduleRoot, designSystem, apiSdk: '', page, layout, route, protocol: 'existing-page' });
ok = applyArtifact('fix', path.join(pageDir, 'docs', 'proposal', 'integration.plan.json'), json(plan)) && ok;
ok = applyArtifact('fix', path.join(pageDir, 'docs', 'proposal', 'proposal.md'), renderProposal(plan)) && ok;

const inventory = buildInventory(src, areas, blocks, blocks.map(b => ({
  id: b.id, area: b.area, layer: b.layer, file: `docs/source/sections/${b.id}.html`, chars: b.html.length,
  texts: textsOf(b.html),
})));
ensureDir(path.dirname(inventoryPath(pageDir)));
ok = applyArtifact('fix', inventoryPath(pageDir), json(inventory)) && ok;

console.log(`\nProtocolo: ${plan.protocol.route} · fase ${plan.protocol.phase}/${plan.protocol.phases.length} (${plan.protocol.phases[plan.protocol.phase - 1]})`);
console.log(`Fuente:    ${sourceFile}`);
console.log(`Estado:    state=${src.stateService || '(ninguno)'} · business=[${src.businessImports.map(b => b.name).join(', ')}]`);
console.log(`Áreas:     ${areas.map(a => `${a.name}(${a.layer})`).join(', ')}`);
console.log(`Bloques:   ${blocks.length} → ${blocks.map(b => `${b.id}=${b.html.length}ch`).join(', ')}`);
console.log(`Claves:    textos=${inventory.texts.length} handlers=${inventory.handlers.length} state=${inventory.stateMembers.length} ids=${inventory.ids.length} i18n=${inventory.i18nKeys.length} ds=${inventory.dsComponents.length}`);
for (const w of plan.warnings) console.log(`WARN: ${w}`);
finish(ok);
