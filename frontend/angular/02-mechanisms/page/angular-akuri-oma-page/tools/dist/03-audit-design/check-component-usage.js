#!/usr/bin/env ts-node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Tool: check-component-usage — rule components (DOMAIN: design — ÁREA B, data-driven)
 * Reads ds.contract.json. "The page counts EXACTLY ONE ds-container[kind=page]; inside it
 *  ≥1 ds-container[kind=container] and inside a container ≥1 ds-container[kind=section];
 *  sections may nest ds-container[kind=subsection] and nothing deeper; row/card are
 *  GROUPERS that group sections (their direct children must be sections). The container
 *  tree is the HEART of the DS: it is the skeleton on which data is deployed via sections.
 *  Every custom element <tag-with-dash> IS in the componentCatalogue (outside = WARNING
 *  deriva/typo); NO manual <main>/<section class> layout; feedback banners on form pages."
 * USAGE: ts-node check-component-usage.ts <pageRoot> [--kind=page|layout]
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage
 */
const common_1 = require("../lib/common");
const arg = process.argv[2];
const kind = (process.argv.find(a => a.startsWith('--kind=')) || '--kind=page').slice('--kind='.length);
if (!arg)
    (0, common_1.usage)('check-component-usage', '[--kind=page|layout]');
const pf = (0, common_1.loadPage)(arg);
const rep = new common_1.Reporter('check-component-usage', pf.name, 'design');
const ds = (0, common_1.loadDsContract)(pf.root);
const catalogue = ds.components.componentCatalogue;
const forbidden = ds.components.forbiddenManualLayout;
const cfg = ds.components.container;
const allTemplates = (0, common_1.collectTemplates)(pf);
// ---- container tree: the HEART of the DS (page → container → row|card → section → subsection) ----
const tree = (0, common_1.containerTree)(allTemplates);
const isLayout = kind === 'layout';
// EXACTLY ONE page container
const pageNodes = tree.filter(n => n.role === 'page');
if (pageNodes.length === 0) {
    rep.fail('No hay ds-container[kind=page] — el contenedor raíz es OBLIGATORIO.');
}
else if (pageNodes.length > 1) {
    rep.fail(`Se espera EXACTAMENTE UN ds-container[kind=page] (encontrados ${pageNodes.length}).`);
}
else {
    rep.pass('Exactamente un ds-container[kind=page] (raíz).');
}
// At least one container INSIDE the page (depth 1)
const containers = tree.filter(n => n.role === 'container' && n.depth === 1);
if (cfg.containerMinPerPage > 0 && containers.length === 0) {
    rep.fail('Falta ds-container[kind=container] de nivel 1 como hijo directo del page container.');
}
else if (containers.length > 0) {
    rep.pass(`${containers.length} ds-container[kind=container] de nivel 1 (header/body/footer/aside).`);
}
else {
    rep.pass('Sin containers requeridos (contrato containerMinPerPage=0).');
}
// At least one section INSIDE a container (pages only — a layout owns the shell;
// the routed pages provide the sections)
const sections = tree.filter(n => n.role === 'section');
if (!isLayout && cfg.sectionMinPerContainer > 0 && sections.length === 0) {
    rep.fail('Falta ds-container[kind=section] — cada container debe desplegar ≥1 sección.');
}
else if (sections.length > 0) {
    rep.pass(`${sections.length} ds-container[kind=section] que despliegan los datos de la página.`);
}
else if (isLayout) {
    rep.pass('Layout sin secciones propias (las secciones llegan de las páginas enrutadas).');
}
else {
    rep.pass('Sin secciones requeridas (contrato sectionMinPerContainer=0).');
}
// Groupers (row|card) group sections ONLY — no loose/structural children inside them.
const grouperKinds = cfg.grouperKinds ?? ['row', 'card'];
for (const n of tree) {
    if (!grouperKinds.includes(n.role))
        continue;
    const children = tree.filter(c => c.depth === n.depth + 1 &&
        tree.indexOf(c) > tree.indexOf(n) && !(tree.slice(tree.indexOf(n) + 1, tree.indexOf(c)).some(b => b.depth <= n.depth)));
    const bad = children.filter(c => c.role !== 'section' && c.role !== '');
    if (bad.length > 0) {
        rep.fail(`El grouper ds-container[kind=${n.role}] (línea ${n.line}) solo debe agrupar sections (hijos: ${bad.map(b => `kind=${b.role || 'sin-kind'}`).join(', ')}).`);
    }
    else {
        rep.pass(`Grouper ds-container[kind=${n.role}] (línea ${n.line}) agrupa solo sections.`);
    }
}
// Limit nesting depth (nothing beyond subsection)
const maxDepth = tree.reduce((mx, n) => Math.max(mx, n.depth), -1);
if (cfg.subsectionMaxDepth >= 0 && maxDepth > cfg.subsectionMaxDepth) {
    rep.fail(`Contenedores anidados a profundidad ${maxDepth}: solo se admite hasta subsection (nivel ${cfg.subsectionMaxDepth}).`);
}
else if (maxDepth >= 0) {
    rep.pass(`Profundidad máxima del árbol de contenedores = ${maxDepth} (page→container→section→subsection).`);
}
// Levels must belong to the declared kind set
const kinds = cfg.kinds ?? ['page', 'container', 'row', 'card', 'section', 'subsection', 'content'];
const unknownKinds = [...new Set(tree.map(n => n.role).filter(r => r && !kinds.includes(r)))];
if (unknownKinds.length) {
    rep.warn(`Kind(s) de contenedor no canónico(s): ${unknownKinds.join(', ')}.`);
}
else {
    rep.pass('Todos los ds-container usan kinds canónicos del contrato.');
}
// requiredChain must be present somewhere (data-driven minimal skeleton) —
// the LAYOUT owns the shell (page→container), the page owns the full spine.
const chain = (isLayout ? ds.components.requiredChainForLayout : null) ?? ds.components.requiredChain ?? [];
const slotPattern = (slot) => {
    const m = slot.match(/^([a-z][a-z0-9-]*)\[([a-zA-Z0-9-]+)=(.+)\]$/);
    if (!m)
        return new RegExp(slot.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const val = m[3].replace(/['"]/g, '');
    return new RegExp(`<${m[1]}[^>]*${m[2]}=['"]${val}['"]`);
};
const chainMissing = chain.filter(slot => !slotPattern(slot).test(allTemplates));
if (chainMissing.length > 0) {
    rep.fail(`Cadena canónica incompleta: faltan ${chainMissing.join(', ')} (requerido por ds.contract.json).`);
}
else {
    rep.pass(`Cadena canónica completa: ${chain.join(' → ')}.`);
}
// every custom element in catalogue
const custom = [...new Set(Array.from(allTemplates.matchAll(/<([a-z][a-z0-9-]+)>/g)).map(m => m[1]))];
const outside = custom.filter(tag => tag.includes('-') && !catalogue.includes(tag) && tag !== 'router-outlet');
if (outside.length > 0) {
    rep.warn(`Componente(s) no catalogado(s) / typo de selector: ${outside.join(', ')}.`);
}
else
    rep.pass('Toda etiqueta custom está en el catálogo ds-*.');
// forbiddenManualLayout
let manualFound = false;
for (const tag of forbidden) {
    if (new RegExp(`<${tag}[^>]*class=`).test(allTemplates)) {
        rep.fail(`Layout manual ${tag} con class prohibido (FORBID LAYOUT).`);
        manualFound = true;
    }
}
if (!manualFound)
    rep.pass('Sin layout manual <main>/<section class>.');
// feedback banners on form pages
const hasForm = /FormGroup|FormBuilder|ReactiveFormsModule/.test(allTemplates + (pf.page?.content ?? ''));
if (hasForm) {
    const banners = ds.feedbackBanners.tags.filter(t => allTemplates.includes(`<${t}`));
    if (banners.length)
        rep.pass('Banner(s) de feedback DS en página con formulario.');
    else
        rep.info('Página con formulario sin banner de feedback DS (ds-error-banner/ds-notification-banner).');
}
process.exit(rep.failed ? 1 : 0);
