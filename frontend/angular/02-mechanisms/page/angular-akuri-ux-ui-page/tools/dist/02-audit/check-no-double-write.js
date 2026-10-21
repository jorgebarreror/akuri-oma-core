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
/** Tool: check-no-double-write — STEP 02 (UX/UI, transversal). Enforces the NO-DOUBLE-WRITE UX
 *  rule at the page level: a form must NOT ask for a "Confirm password" (or any duplicate field
 *  pattern); labels/options must not be declared twice across FILES (single source of truth).
 *  Comments are stripped so doc prose mentioning the rule does not raise a false positive.
 *  EXIT 0=PASS, 1=FAIL/WARN, 2=usage. */
const path = __importStar(require("path"));
const common_1 = require("../lib/common");
const pageRoot = process.argv[2];
if (!pageRoot) {
    console.error('USAGE: check-no-double-write.ts <pageRoot>');
    process.exit(2);
}
const pf = (0, common_1.loadPage)(pageRoot);
const rep = new common_1.Reporter('check-no-double-write', pf.name, 'structure');
const files = [
    ...(pf.page ? [pf.page] : []),
    ...pf.sections,
    ...(0, common_1.walk)(pageRoot, ['.html']).map(f => ({ rel: f, content: (0, common_1.read)(f) })),
];
/** Strip line comments (//) and block comments (/* *​/), and HTML comments, before matching. */
function stripComments(src) {
    return src
        .replace(/\/\*[\s\S]*?\*\//g, '') // block
        .replace(/^\s*\/\/.*$/gm, '') // full-line //
        .replace(/<!--[\s\S]*?-->/g, ''); // html
}
// 1) Forbidden "Confirm password" duplicate field pattern (only in CODE, not comments).
const allCode = files.map(f => stripComments(f.content)).filter(Boolean).join('\n');
const confirm = /confirm[\s-]*password|password[\s-]*confirm|repite[\s-]?(la\s*)?contraseña|confirma[\s-]?tu\s*contraseña/gi;
if (confirm.test(allCode)) {
    rep.fail('"confirm password" duplicate-field pattern found in code — forbidden (no double-write).');
}
else {
    rep.pass('no double-write "confirm password" pattern found in code.');
}
// 2) Duplicate UX text key (label/placeholder/title) across DISTINCT files.
const seen = new Map();
for (const f of files) {
    const re = /(?:i18n|label|placeholder|title)\s*[:=]\s*['"](\S+)['"]/gi;
    let m;
    while ((m = re.exec(f.content))) {
        const v = m[1];
        if (!seen.has(v))
            seen.set(v, new Set());
        seen.get(v).add(path.basename(f.rel));
    }
}
for (const [v, fileSet] of seen) {
    if (fileSet.size > 1) {
        rep.warn(`UX text '${v}' declared in ${fileSet.size} files (${[...fileSet].join(', ')}) — single source of truth (no double-write).`);
    }
}
console.log(`--- ${rep.failed} FAIL, ${rep.warns} WARN ---`);
process.exit(rep.failed || rep.warns ? 1 : 0);
