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
 * Tool: check-semantic-tokens — rule tokens (DOMAIN: design — ÁREA B)
 * Reads ds.contract.json at runtime. "Styling via var(--ds-*) / var(--color-*) /
 *  color-mix() ONLY; NO var(--oma-*) (legacy); NO raw hex/rgb/hsl except exemptions."
 * USAGE: ts-node check-semantic-tokens.ts <pageRoot>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage
 */
const path = __importStar(require("path"));
const common_1 = require("../lib/common");
const arg = process.argv[2];
if (!arg)
    (0, common_1.usage)('check-semantic-tokens');
const pf = (0, common_1.loadPage)(arg);
const rep = new common_1.Reporter('check-semantic-tokens', pf.name, 'design');
const ds = (0, common_1.loadDsContract)(pf.root);
const allowed = ds.tokens.namespaceAllowed;
const legacy = ds.tokens.namespaceLegacy;
const rawPatterns = ds.tokens.colorLiteralPatternsForbidden;
const exemptions = ds.tokens.colorExemptions;
const hexRe = new RegExp(ds.tokens.hexPatternForbidden, 'i');
const styleFiles = (0, common_1.walk)(pf.root, ['.scss', '.html', '.css']).filter(f => !/\.spec\./.test(f));
if (styleFiles.length === 0) {
    rep.info('Sin archivos de estilo .scss/.html/.css en la página.');
    process.exit(0);
}
for (const f of styleFiles) {
    const c = (0, common_1.read)(f);
    const rel = path.relative(pf.root, f);
    for (const ns of legacy) {
        if (c.includes(`var(${ns}`) || c.includes(`var(${ns}`)) {
            rep.fail(`Token legacy ${ns}* usado (prohibido REFUSE TOKEN).`, rel);
        }
    }
    for (const pat of rawPatterns) {
        const escaped = pat.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const re = new RegExp(escaped, 'i');
        let m;
        while ((m = re.exec(c))) {
            const slice = c.slice(m.index, m.index + 60);
            if (!exemptions.some(ex => slice.includes(ex))) {
                rep.fail(`Color crudo '${pat}' en línea (FORBID RAW COLOR).`, rel);
                break;
            }
        }
    }
    const hexes = c.match(hexRe);
    if (hexes) {
        for (const h of hexes) {
            if (!exemptions.some(ex => ex.toLowerCase() === h.toLowerCase())) {
                rep.fail(`Color hex crudo ${h} (FORBID RAW COLOR).`, rel);
                break;
            }
        }
    }
    if (/(var\(--[a-z]+-|var\(--oma-)/i.test(c) && !/(var\(--ds-|var\(--color-)/i.test(c)) {
        rep.warn('Estilos que no usan el namespace permitido --ds-*/--color-*.', rel);
    }
}
process.exit(rep.failed ? 1 : 0);
