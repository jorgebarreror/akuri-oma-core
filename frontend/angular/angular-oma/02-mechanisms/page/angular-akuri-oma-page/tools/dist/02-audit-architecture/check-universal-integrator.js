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
 * Tool: check-universal-integrator — rule integrator (DOMAIN: structure — ÁREA A)
 * "A page has ONE universal integrator with the canonical ds-container chain
 *  page→container→section; the universal integrator is ALWAYS the starting point — viewport
 *  SPECIALIZED integrators are created ONLY if the universal template cannot cover a
 *  breakpoint (never instead of it). The orchestrator (kind=page) does NOT render
 *  <router-outlet> (that belongs to the layout); the layout (kind=layout) renders exactly
 *  one <router-outlet> and carries NO integrator. The integrator only exposes
 *  @Input/@Output, never injects business services; no useClass/useFactory mock switching."
 * USAGE: ts-node check-universal-integrator.ts <pageRoot> [--kind=page|layout]
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage
 */
const path = __importStar(require("path"));
const common_1 = require("../lib/common");
const arg = process.argv[2];
const kind = (process.argv.find(a => a.startsWith('--kind=')) || '--kind=page').slice('--kind='.length);
if (!arg)
    (0, common_1.usage)('check-universal-integrator', '[--kind=page|layout]');
const pf = (0, common_1.loadPage)(arg);
const rep = new common_1.Reporter('check-universal-integrator', pf.name, 'structure');
const stem = pf.name;
const ui = (0, common_1.universalIntegrator)(pf);
if (!ui) {
    if (kind === 'layout') {
        rep.info('Layout sin universal integrator (los layouts globales no llevan integrator).');
    }
    else {
        rep.fail('No universal integrator under integrators/.');
        process.exit(1);
    }
}
if (ui) {
    rep.pass(`Universal integrator: ${path.basename(ui.rel)}`);
    auditIntegrator(ui, pf, rep, stem);
}
// universal is the ALWAYS-first starting point; specialized only layered on top when needed.
const specialized = pf.integrators.filter(i => !/universal\.integrator\.ts/.test(i.rel));
if (pf.integrators.length > 0) {
    if (specialized.length === 0) {
        rep.pass('Solo universal integrator (los especializados por viewport se crean solo si hacen falta).');
    }
    else {
        rep.info(`${specialized.length} integrator(s) especializado(s) además del universal — revisar que el universal no pueda cubrirlos (regla: universal primero).`);
    }
}
if (kind === 'page' && pf.page) {
    if (/<router-outlet\s*\/?>/.test(pf.page.content)) {
        rep.fail('El orquestador de PÁGINA renderiza <router-outlet>: eso es del layout.', pf.page.rel);
    }
    else
        rep.pass('La página no renderiza <router-outlet>.');
}
else if (kind === 'layout' && pf.page) {
    if (/<router-outlet\s*\/?>/.test(pf.page.content)) {
        rep.pass('Layout renderiza <router-outlet> (oficio único del layout).');
    }
    else {
        rep.fail('Layout sin <router-outlet>: un layout es la página-con-layout.', pf.page.rel, (0, common_1.findLine)(pf.page.content, /template/));
    }
}
process.exit(rep.failed ? 1 : 0);
function auditIntegrator(ui, pf, rep, stem) {
    const c = ui.content;
    const sel = `[${stem}-universal-integrator]`;
    if (!c.includes(sel)) {
        rep.warn(`Selector no canónico '${sel}' esperado.`, ui.rel);
    }
    else
        rep.pass(`selector ${sel}`);
    if (!/host\s*:\s*\{\s*class\s*:\s*['"]flex flex-col h-full w-full['"]/.test(c)) {
        rep.warn("Host del integrator distinto de 'flex flex-col h-full w-full'.", ui.rel);
    }
    else
        rep.pass('Host integrator correcto.');
    const tpl = [c, ...pf.sections.map(s => s.content)].join('\n');
    const tree = (0, common_1.containerTree)(tpl);
    const roles = tree.map(n => n.role);
    const has = (r) => roles.includes(r);
    if (!has('page') || !has('container') || !has('section')) {
        rep.fail('Falta la cadena canónica ds-container(kind=page)→(kind=container)→(kind=section) en integrator/página.', ui.rel);
    }
    else
        rep.pass('Cadena ds-container(kind=page)→(kind=container)→(kind=section).');
    if (/constructor\s*\(\s*private\s+\w*(Service|State)\b/.test(c)) {
        rep.fail('El integrator inyecta servicios de negocio (solo @Input/@Output).', ui.rel);
    }
    else
        rep.pass('Integrator no inyecta servicios de negocio.');
    if (/useClass\s*:|useFactory\s*:/.test(c)) {
        rep.warn('useClass/useFactory switching detectado (mock externo).', ui.rel);
    }
    else
        rep.pass('Sin useClass/useFactory.');
}
