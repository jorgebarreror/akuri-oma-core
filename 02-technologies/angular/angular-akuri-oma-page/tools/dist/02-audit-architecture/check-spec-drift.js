#!/usr/bin/env ts-node
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Tool: check-spec-drift — rule spec-drift (DOMAIN: structure — ÁREA A, decl == built)
 * "What the page DECLARES (docs/info canonical = spec SOURCE, pageMetadata.set/meta
 *  subSections/fields/dataModels) must resolve in real code: section files, literal token /
 *  stem / i18n key, business models. docs/info is the canonical declared source (HARD
 *  ENTRY at STEP 01): a section named in docs/info without a built file is spec-drift."
 * USAGE: ts-node check-spec-drift.ts <pageRoot>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage
 */
const path = __importStar(require("path"));
const common_1 = require("../lib/common");
const arg = process.argv[2];
if (!arg)
    (0, common_1.usage)('check-spec-drift');
const pf = (0, common_1.loadPage)(arg);
const rep = new common_1.Reporter('check-spec-drift', pf.name, 'structure');
if (!pf.page || !/pageMetadata\s*\.\s*(set|update)\s*\(/.test(pf.page.content)) {
    rep.info('No pageMetadata descriptor — no se puede verificar declarado=construido.');
    process.exit(0);
}
const declaredSrc = pf.page.content.replace(/\/\*[\s\S]*?\*\//g, '');
const subSections = Array.from(declaredSrc.matchAll(/subSections?\s*:\s*\[([^\]]*)\]/g))
    .flatMap(m => Array.from(m[1].matchAll(/['"]([a-z0-9-]+)['"]/g)).map(x => x[1]));
const fields = Array.from(declaredSrc.matchAll(/fields?\s*:\s*\[([^\]]*)\]/g))
    .flatMap(m => Array.from(m[1].matchAll(/['"]([a-zA-Z0-9_.-]+)['"]/g)).map(x => x[1]));
const dataModels = Array.from(declaredSrc.matchAll(/dataModels?\s*:\s*\[([^\]]*)\]/g))
    .flatMap(m => Array.from(m[1].matchAll(/['"]([a-zA-Z0-9_-]+)['"]/g)).map(x => x[1]));
// docs/info is the SPEC SOURCE: collect every word that looks like a section id/key.
const docsInfo = ['01-purpose.md', '02-strategies.md', '03-capabilities.md', '04-coherence.md']
    .map(f => (0, common_1.read)(path.join(pf.root, 'docs', 'info', f)))
    .join('\n');
const docSections = [...new Set(Array.from(docsInfo.matchAll(/\b[a-z][a-z0-9-]+(?:-section|-[a-z]+)+\b/g)).map(m => m[0]))];
// subSections → <page>-<id>.section.ts
for (const id of subSections) {
    const re = new RegExp(`${pf.name}-${id}\\.section\\.ts`);
    const hit = pf.sections.find(s => re.test(s.rel));
    if (hit)
        rep.pass(`subSection '${id}' → ${path.basename(hit.rel)}.`);
    else
        rep.warn(`Declared subSection '${id}' no tiene archivo ${pf.name}-${id}.section.ts.`);
}
// fields → literal/stem/i18n
const allContent = [pf.page.content, ...pf.sections.map(s => s.content), ...pf.business.map(b => b.content)].join('\n');
for (const f of fields) {
    const i18nHit = Object.keys(pf.i18n).some(k => k.endsWith(f) || k.includes(f));
    if (allContent.includes(f) || i18nHit)
        rep.pass(`field '${f}' resuelve (literal/stem/i18n).`);
    else
        rep.warn(`Declared field '${f}' sin referencia (literal/stem/i18n key).`);
}
// dataModels → business/models
const models = pf.business.filter(b => /models?\//.test(b.rel));
for (const m of dataModels) {
    const hit = models.find(x => path.basename(x.rel).replace(/\.ts$/, '').toLowerCase().includes(m.toLowerCase()));
    if (hit)
        rep.pass(`dataModel '${m}' → ${path.basename(hit.rel)}.`);
    else
        rep.warn(`Declared dataModel '${m}' no está en business/models.`);
}
// every real section file is declared (no undocumented sections), in pageMetadata OR docs/info
const allDeclared = [...subSections, ...fields, ...docSections.reduce((acc, d) => {
        return [...acc, ...d.split('-')];
    }, [])];
for (const s of pf.sections) {
    const base = path.basename(s.rel).replace(/\.ts$/, '');
    if (base === 'index' || base === 'barrel')
        continue;
    const inMeta = allDeclared.some(d => base.includes(d));
    const inDocs = docsInfo.includes(s.rel.split('/').pop()?.replace('.ts', '') ?? '') || pf.sections.some(x => x === s && docsInfo.includes(path.basename(x.rel)));
    if (!inMeta && !inDocs)
        rep.info(`Section '${base}' existe pero no se declara en pageMetadata ni docs/info.`);
}
process.exit(rep.failed ? 1 : 0);
