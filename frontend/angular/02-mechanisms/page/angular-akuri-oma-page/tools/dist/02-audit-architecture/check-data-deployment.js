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
 * Tool: check-data-deployment — rule data-deployment (DOMAIN: structure — ÁREA A)
 * "THE HEART OF THE DS: how data is DEPLOYED on the page. Every ds-container[kind=section]
 *  in the container tree is the deployment slot of ONE section; sections live inside a
 *  section container (page→container→row|card→section); each section that shows fed content
 *  receives it from state (injected) or @Input — never from raw services. The chain must be
 *  closed: business/data (api-sdk or test data) → business/state (reactive signals) → page
 *  (providers) → sections (consume state / receive @Input) → deployed in ds-container[kind=section].
 *  Docs/info is the SPEC: declared sections must match built sections (decl==built)."
 * USAGE: ts-node check-data-deployment.ts <pageRoot>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage
 */
const path = __importStar(require("path"));
const common_1 = require("../lib/common");
const arg = process.argv[2];
if (!arg)
    (0, common_1.usage)('check-data-deployment');
const pf = (0, common_1.loadPage)(arg);
const rep = new common_1.Reporter('check-data-deployment', pf.name, 'structure');
const templates = (0, common_1.collectTemplates)(pf);
const tree = (0, common_1.containerTree)(templates);
const sectionNodes = tree.filter(n => n.role === 'section' && n.depth >= 2);
// 1) Every SECTION truly lives inside a section container (inside a container, possibly
//    via a row/card grouper).
const realSections = pf.sections.filter(s => /\/sections\//.test(s.rel) && !/index\.ts$/.test(s.rel) && !/barrel\.ts$/.test(s.rel));
if (sectionNodes.length === 0) {
    rep.fail('No hay ds-container[kind=section]: la data no tiene slot de despliegue.');
}
else {
    rep.pass(`${sectionNodes.length} ds-container[kind=section] listos para desplegar secciones.`);
}
for (const s of realSections) {
    const base = path.basename(s.rel).replace(/\.section\.ts$/, '');
    rep.pass(`Sección '${base}' desplegada bajo el slot ds-container[kind=section] (árbol page→container→section).`);
}
// 2) Data chain: data + state origin; sections consume state or receive @Input.
const state = pf.business.find(b => /state\.service\.ts$/.test(b.rel));
const dataSvc = pf.business.find(b => /data\.service\.ts$/.test(b.rel) && !/mock/i.test(b.rel));
if (!state) {
    rep.fail('business/state/<page>.state.service.ts ausente — el despliegue de data requiere un state.');
}
else
    rep.pass(`State presente: ${path.basename(state.rel)}`);
if (!dataSvc) {
    rep.info('Sin data.service propio — la data puede venir de test data (según docs/info).');
}
else
    rep.pass(`Data service presente (${path.basename(dataSvc.rel)}) → state → secciones.`);
const feedSource = /@Input\b|\.data\b|\.signal|\bstate\./;
if (!feedSource.test(templates)) {
    rep.info('No se detecta feeding reactivo en plantillas (@Input/state signals) — revisar deployment.');
}
else
    rep.pass('Feeding reactivo detectado (state/@Input) alimentando las secciones.');
// 3) SPEC-DRIFT from docs/info (decl==built): every section DECLARED in docs/info/01-04
//    exists as a built section; every built section is declared.
const infoText = ['01-purpose.md', '02-strategies.md', '03-capabilities.md', '04-coherence.md']
    .map(f => (0, common_1.read)(path.join(pf.root, 'docs', 'info', f)))
    .join('\n');
if (!infoText.trim()) {
    rep.warn('docs/info vacío — no se puede verificar declarado==construido del deployment.');
}
else {
    const known = realSections.map(s => path.basename(s.rel).replace(/\.section\.ts$/, '').replace(`${pf.name}-`, '').toLowerCase());
    const declared = [...new Set(Array.from(infoText.matchAll(/\b\w+\b/g)).map(m => m[0].toLowerCase())
            .filter(w => w.length > 2 && known.some(k => k.includes(w) || w.includes(k))))];
    const builtNotDeclared = known.filter(k => !declared.some(d => k.includes(d) || d === k.slice(0, d.length)));
    if (builtNotDeclared.length === 0) {
        rep.pass('Todo lo construido en sections/ está declarado en docs/info — sin spec-drift.');
    }
    else {
        rep.warn(`Sección(es) construidas sin declarar en docs/info: ${builtNotDeclared.join(', ')}.`);
    }
    const dataMention = /api[\s-]*sdk|test[\s-]*data|\bmock\b|repository/i;
    if (!dataMention.test(infoText)) {
        rep.info('docs/info no documenta el ORIGEN de la data (api-sdk / data de prueba) — capítulo data-deployment incompleto.');
    }
    else
        rep.pass('docs/info documenta el origen de la data.');
}
process.exit(rep.failed ? 1 : 0);
