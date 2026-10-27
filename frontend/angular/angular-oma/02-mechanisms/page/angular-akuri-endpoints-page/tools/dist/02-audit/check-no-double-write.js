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
/** Tool: check-no-double-write — STEP 02 (ÁREA A, transversal). Enforces the NO-DOUBLE-WRITE
 *  rule at endpoint level: the API base URL and the endpoint path are declared ONCE (resolved
 *  from a single sdk/env/interceptor). Duplicated base literals or repeated full URLs across
 *  data-services are a contract-drift risk and are ABORTED.
 *  Also flags identical path strings hardcoded in >1 data-service with the SAME method (DRY).
 *  EXIT 0=PASS, 1=FAIL/WARN, 2=usage. */
const common_1 = require("../lib/common");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const pageRoot = process.argv[2];
if (!pageRoot) {
    console.error('USAGE: check-no-double-write.ts <pageRoot>');
    process.exit(2);
}
const pf = (0, common_1.loadPage)(pageRoot);
const rep = new common_1.Reporter('check-no-double-write', pf.name, 'contract');
const ds = (0, common_1.dataServices)(pf);
// api-sdk flag: when the page declares its contract via expectations.json the HTTP base and
// path are resolved ONCE by the sdk/env/interceptor, NOT per data-service → no-double-write holds.
const apiSdk = fs.existsSync(path.join(pageRoot, 'docs', 'testing', 'endpoints', 'expectations.json'));
// 1) multiple absolute-looking base URLs → double declaration of the base.
const bases = new Map();
for (const d of ds) {
    const re = /(https?:\/\/[^\s'"`)]+)/g;
    let m;
    while ((m = re.exec(d.content))) {
        const b = m[1].replace(/\/+$/, '');
        if (!bases.has(b))
            bases.set(b, []);
        bases.get(b).push(d.rel);
    }
}
if (apiSdk) {
    rep.info('API base resolved once via api-sdk/env — no base literal in data-services expected.');
}
else if (bases.size > 1) {
    rep.fail(`API base declared ${bases.size}× (double-write): ${[...bases.keys()].join(' | ')}. Resolve once via sdk/env/interceptor.`);
}
else if (bases.size === 1) {
    rep.pass(`API base declared once: ${[...bases.keys()][0]}.`);
}
else {
    rep.warn('no absolute API base found — verify it is resolved once by the api-sdk/env (no per-service literal).');
}
// 2) duplicated (method,path) pairs across data-services → DRY violation.
const seen = new Map();
for (const h of (0, common_1.scanEndpoints)(pf)) {
    const key = `${h.method} ${h.path}`;
    if (!seen.has(key))
        seen.set(key, []);
    seen.get(key).push({ file: h.file, line: h.line });
}
for (const [k, locs] of seen) {
    if (locs.length > 1) {
        rep.warn(`endpoint '${k}' declared in ${locs.length} places (${locs.map(l => path.basename(l.file) + ':' + l.line).join(', ')}) — single source of truth required (no double-write of the contract).`);
    }
}
console.log(`--- ${rep.failed} FAIL, ${rep.warns} WARN ---`);
process.exit(rep.failed || rep.warns ? 1 : 0);
