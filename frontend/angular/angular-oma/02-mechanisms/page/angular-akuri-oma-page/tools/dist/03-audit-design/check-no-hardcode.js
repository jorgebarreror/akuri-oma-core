#!/usr/bin/env ts-node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Tool: check-no-hardcode — rule no-hardcode (DOMAIN: design — ÁREA B)
 * "No inline style="…", no <style> block, no styles: [] in components."
 * USAGE: ts-node check-no-hardcode.ts <pageRoot>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage
 */
const common_1 = require("../lib/common");
const arg = process.argv[2];
if (!arg)
    (0, common_1.usage)('check-no-hardcode');
const pf = (0, common_1.loadPage)(arg);
const rep = new common_1.Reporter('check-no-hardcode', pf.name, 'design');
const allFiles = (0, common_1.walk)(pf.root, ['.ts', '.html']);
let ok = true;
for (const f of allFiles) {
    const rel = f.replace(pf.root + '/', '');
    const c = (0, common_1.read)(f);
    if (/<style\b/.test(c)) {
        rep.fail('Bloque <style> inline encontrado (prohibido).', rel);
        ok = false;
    }
    if (/styles\s*:\s*\[/.test(c)) {
        rep.fail('styles: [] inline en componente (prohibido).', rel);
        ok = false;
    }
    const styleAttr = c.match(/style\s*=\s*(['"])([\s\S]*?)\1/g);
    if (styleAttr) {
        for (const s of styleAttr) {
            if (/#[0-9a-fA-F]|rgb\(|rgba\(|hsl\(|oklch\(|\dpx|\drem|\dem/.test(s)) {
                rep.fail(`Atributo style="…" con valor visual hardcodeado: ${s.slice(0, 50)}`, rel);
                ok = false;
                break;
            }
        }
    }
}
if (ok)
    rep.pass('Sin estilos inline/hardcodeados.');
process.exit(rep.failed ? 1 : 0);
