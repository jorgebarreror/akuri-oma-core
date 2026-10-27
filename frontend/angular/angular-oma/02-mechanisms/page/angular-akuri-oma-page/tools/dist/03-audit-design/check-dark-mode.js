#!/usr/bin/env ts-node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Tool: check-dark-mode — rule dark-mode (DOMAIN: design — ÁREA B)
 * Reads ds.contract.json. "Brand surfaces (--color-primary inline) require the dark override
 *  (themeHook + color-mix()); surfaces use scoped surfaceTokens."
 * USAGE: ts-node check-dark-mode.ts <pageRoot>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage
 */
const common_1 = require("../lib/common");
const arg = process.argv[2];
if (!arg)
    (0, common_1.usage)('check-dark-mode');
const pf = (0, common_1.loadPage)(arg);
const rep = new common_1.Reporter('check-dark-mode', pf.name, 'design');
const ds = (0, common_1.loadDsContract)(pf.root);
const hook = ds.darkMode.themeHook;
const mix = ds.darkMode.requiredColorMix;
const cssFiles = (0, common_1.walk)(pf.root, ['.scss', '.css', '.html']);
let usesBrand = false;
let hasOverride = false;
for (const f of cssFiles) {
    const c = (0, common_1.read)(f);
    const rel = f.replace(pf.root + '/', '');
    if (/--color-primary/.test(c))
        usesBrand = true;
    if (c.includes(hook) && c.includes(mix))
        hasOverride = true;
    if (/--color-primary/.test(c) && !c.includes(hook)) {
        rep.warn(`Superficie --color-primary sin hook de dark mode en ${rel}.`, rel);
    }
}
if (!usesBrand) {
    rep.pass('Sin uso de --color-primary inline — dark mode no aplica aquí.');
}
else if (hasOverride) {
    rep.pass(`Dark override presente (${hook} + color-mix()).`);
}
else {
    rep.fail('Superficies brand sin override dark completo (REQUIRE DARK OVERRIDE).');
}
process.exit(rep.failed ? 1 : 0);
