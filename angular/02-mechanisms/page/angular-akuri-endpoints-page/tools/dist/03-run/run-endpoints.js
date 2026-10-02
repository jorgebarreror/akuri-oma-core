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
/** Tool: run-endpoints — STEP 03 (Stage 1, FUNCIONAL). Deterministically probes the page's
 *  endpoints against a LIVE backend (or swagger/mock base) — NO graphical UI. For each
 *  endpoint declared in the page data-services it issues the real HTTP request and records the
 *  observed status. Optional expectations JSON (docs/testing/endpoints/expectations.json) can
 *  encode [{"method","path","status"}] for exact status matching; without it, 2xx = PASS.
 *  Writes a machine-readable results file (default: <pageRoot>/docs/reports/latest-stage1.json).
 *  EXIT 0=all PASS, 1=any FAIL, 2=usage. */
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const common_1 = require("../lib/common");
const pageRoot = process.argv[2];
const baseArg = process.argv.find(a => a.startsWith('--base='));
const outArg = process.argv.find(a => a.startsWith('--out='));
const base = baseArg ? baseArg.slice('--base='.length) : '';
if (!pageRoot || !base) {
    console.error('USAGE: run-endpoints.ts <pageRoot> --base=<apiBase> [--out=<results.json>]');
    process.exit(2);
}
const out = outArg ? outArg.slice('--out='.length) : path.join((0, common_1.reportsDir)(pageRoot), 'latest-stage1.json');
const pf = (0, common_1.loadPage)(pageRoot);
// Source of truth: expectations.json when present (api-sdk pages), else static scan.
const hits = (0, common_1.declaredEndpoints)(pf);
if (hits.length === 0) {
    console.log('FAIL: no endpoints declared (expectations.json or scanEndpoints).');
    process.exit(1);
}
const results = [];
const timeoutMs = 8000;
(async () => {
    for (const h of [...new Map(hits.map(h => [h.method + ' ' + h.path, h])).values()]) {
        const url = base.replace(/\/+$/, '') + '/' + h.path.replace(/^\/+/, '');
        const expected = h.status ?? null;
        const ok = (code) => expected === null ? (code >= 200 && code < 300) : code === expected;
        const init = { method: h.method, signal: undefined, headers: { 'content-type': 'application/json' } };
        if (h.body !== undefined)
            init.body = typeof h.body === 'string' ? h.body : JSON.stringify(h.body);
        try {
            const ctrl = new AbortController();
            const t = setTimeout(() => ctrl.abort(), timeoutMs);
            init.signal = ctrl.signal;
            const res = await fetch(url, init).catch(e => { throw e; });
            clearTimeout(t);
            const code = res.status;
            const pass = ok(code);
            results.push({
                tool: 'run-endpoints', domain: 'functional', status: pass ? 'PASS' : 'FAIL',
                message: `${h.method} ${h.path} → ${code}${expected !== null ? ` (expected ${expected})` : ''}`,
                method: h.method, path: h.path, expected: expected ?? undefined, observed: code,
            });
            console.log(`${pass ? 'PASS' : 'FAIL'}: [run-endpoints/functional] (${pf.name}) ${h.method} ${h.path} → ${code}`);
        }
        catch (e) {
            results.push({
                tool: 'run-endpoints', domain: 'functional', status: 'FAIL',
                message: `${h.method} ${h.path} → ERROR ${e?.name === 'AbortError' ? '(timeout)' : String(e?.message ?? e)}`,
                method: h.method, path: h.path, expected: expected ?? undefined,
            });
            console.log(`FAIL: [run-endpoints/functional] (${pf.name}) ${h.method} ${h.path} → ERROR ${e?.message ?? e}`);
        }
    }
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, JSON.stringify({ page: pf.name, base, results, verdict: results.some(r => r.status === 'FAIL') ? 'FAIL' : 'PASS' }, null, 2), 'utf8');
    console.log(`WRITE: ${out}`);
    const fails = results.filter(r => r.status === 'FAIL').length;
    console.log(`--- STAGE 1: ${results.length - fails}/${results.length} PASS (base=${base}) ---`);
    process.exit(fails ? 1 : 0);
})();
