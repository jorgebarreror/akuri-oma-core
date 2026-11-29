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
 * Tool: check-section-architecture — rule sections (DOMAIN: structure — ÁREA A)
 * "sections/ exists with ≥ 1 *.section.ts AND a barrel index.ts; every section injects only
 *  framework (FormBuilder, Router, TranslocoService); every selector used in the template has
 *  its file in sections/ (no orphans)."
 * USAGE: ts-node check-section-architecture.ts <pageRoot>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage
 */
const path = __importStar(require("path"));
const common_1 = require("../lib/common");
const arg = process.argv[2];
if (!arg)
    (0, common_1.usage)('check-section-architecture');
const pf = (0, common_1.loadPage)(arg);
const rep = new common_1.Reporter('check-section-architecture', pf.name, 'structure');
if (pf.sections.length === 0) {
    rep.fail('sections/ sin archivos *.section.ts.');
    process.exit(1);
}
rep.pass(`${pf.sections.length} section(s) encontradas.`);
const underSections = pf.sections.filter(s => /\/sections\//.test(s.rel));
const barrel = underSections.find(s => /index\.ts$/.test(s.rel) || /barrel\.ts$/.test(s.rel));
if (!barrel) {
    rep.fail('sections/ carece de barrel index.ts.');
}
else
    rep.pass('Barrel index.ts present.');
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
}
else
    rep.pass('Toda sección usada tiene su archivo (sin huérfanos).');
process.exit(rep.failed ? 1 : 0);
