#!/usr/bin/env ts-node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Tool: check-page-shape — rule page-shape (DOMAIN: structure — ÁREA A)
 * "A page is a standalone, OnPush orchestrator with canonical flex host, state providers,
 *  and auto-declared design in pageMetadata."
 * USAGE: ts-node check-page-shape.ts <pageRoot>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage
 */
const common_1 = require("../lib/common");
const arg = process.argv[2];
if (!arg)
    (0, common_1.usage)('check-page-shape');
const pf = (0, common_1.loadPage)(arg);
const rep = new common_1.Reporter('check-page-shape', pf.name, 'structure');
if (!pf.page) {
    rep.fail('No <name>.page.ts orchestrator.');
    process.exit(rep.failed ? 1 : 0);
}
const c = pf.page.content;
if (!/standalone\s*:\s*true/.test(c)) {
    rep.fail('La page no es standalone. Agregar `standalone: true`.', pf.page.rel, (0, common_1.findLine)(c, /@Component/));
}
else
    rep.pass('Es standalone.');
if (!/changeDetection\s*:\s*ChangeDetectionStrategy\.OnPush/.test(c)) {
    rep.warn('Sin ChangeDetectionStrategy.OnPush.', pf.page.rel);
}
else
    rep.pass('changeDetection OnPush.');
const okHost = /host\s*:\s*\{\s*class\s*:\s*['"]flex flex-col flex-1 min-h-0 w-full['"]/.test(c);
if (!okHost) {
    const bad = /absolute\s+inset-0/.test(c);
    rep[bad ? 'fail' : 'warn'](bad ? "Host usa `absolute inset-0` (rompe el scroll del body container). Usar 'flex flex-col flex-1 min-h-0 w-full'."
        : `Host de la page no coincide con 'flex flex-col flex-1 min-h-0 w-full'.`, pf.page.rel, (0, common_1.findLine)(c, /host\s*:/));
}
else
    rep.pass('Host flex canónico correcto.');
const pIdx = c.indexOf('providers:');
const ps = pIdx === -1 ? '' : c.slice(pIdx, c.indexOf('changeDetection') > pIdx ? c.indexOf('changeDetection') : c.length);
if (!/StateService/.test(ps) && !/DataService/.test(ps)) {
    rep.fail('providers no declara un StateService ni DataService.', pf.page.rel);
}
else
    rep.pass('providers declara state/data service.');
if (!/pageMetadata\s*\.\s*(set|update)\s*\(/.test(c)) {
    rep.info('La page no auto-declara su diseño vía pageMetadata (dificulta audit y spec-drift).');
}
else
    rep.pass('pageMetadata auto-declarado.');
process.exit(rep.failed ? 1 : 0);
