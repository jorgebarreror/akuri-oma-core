#!/usr/bin/env ts-node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Tool: check-icons — rule icons (DOMAIN: design — ÁREA B)
 * Reads ds.contract.json. "Icons from allowedSystem; NOT forbiddenLegacy (CRITICAL); no
 *  inline SVGs except the brand logo."
 * USAGE: ts-node check-icons.ts <pageRoot>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage
 */
const common_1 = require("../lib/common");
const arg = process.argv[2];
if (!arg)
    (0, common_1.usage)('check-icons');
const pf = (0, common_1.loadPage)(arg);
const rep = new common_1.Reporter('check-icons', pf.name, 'design');
const ds = (0, common_1.loadDsContract)(pf.root);
const allowed = ds.icons.allowedSystem;
const legacy = ds.icons.forbiddenLegacy;
const allFiles = (0, common_1.walk)(pf.root, ['.ts', '.html']);
let foundAllowed = 0;
for (const f of allFiles) {
    const c = (0, common_1.read)(f);
    const rel = f.replace(pf.root + '/', '');
    for (const l of legacy) {
        if (c.includes(l))
            rep.fail(`Icono legacy '${l}' usado (REFUSE ICON — CRITICAL).`, rel);
    }
    if (/<svg\b/.test(c) && !/logo/i.test(c)) {
        rep.warn('SVG inline detectado (excepto logo de marca).', rel);
    }
    foundAllowed += allowed.filter(sys => c.includes(sys)).length;
}
if (foundAllowed === 0 && !legacy.some(l => allFiles.some(f => (0, common_1.read)(f).includes(l)))) {
    rep.info('Sin sistema de iconos del DS detectado (USE ICON SYSTEM).');
}
else if (foundAllowed > 0) {
    rep.pass(`Sistema de iconos del DS usado (${allowed.filter(s => allFiles.some(f => (0, common_1.read)(f).includes(s))).join(', ')}).`);
}
process.exit(rep.failed ? 1 : 0);
