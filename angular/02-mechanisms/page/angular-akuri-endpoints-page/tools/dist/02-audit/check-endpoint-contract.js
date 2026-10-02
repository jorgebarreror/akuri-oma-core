#!/usr/bin/env ts-node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("../lib/common");
const pageRoot = process.argv[2];
if (!pageRoot) {
    console.error('USAGE: check-endpoint-contract.ts <pageRoot>');
    process.exit(2);
}
const pf = (0, common_1.loadPage)(pageRoot);
const rep = new common_1.Reporter('check-endpoint-contract', pf.name, 'contract');
const hits = (0, common_1.declaredEndpoints)(pf);
if (hits.length === 0) {
    rep.fail('no HTTP endpoints declared (expectations.json or scanEndpoints of data-services) — nothing to evaluate.');
    process.exit(1);
}
rep.info(`contract source: ${pf.root}/docs/testing/endpoints/expectations.json exists ? ${require('fs').existsSync(require('path').join(pf.root, 'docs', 'testing', 'endpoints', 'expectations.json')) ? 'expectations.json (api-sdk) — authority' : 'static scan of data-services'}`);
const verblike = /https?:\/\/|:3155|:3\d{3}|localhost|\/\//;
for (const h of hits) {
    if (!/^(GET|POST|PUT|PATCH|DELETE|OPTIONS|HEAD)$/.test(h.method)) {
        rep.fail(`endpoint method not canonical: '${h.method}'`, h.file, h.line);
        continue;
    }
    if (!h.path || h.path.trim() === '') {
        rep.fail(`endpoint has empty path`, h.file, h.line);
        continue;
    }
    if (verblike.test(h.path)) {
        rep.fail(`endpoint path should be RELATIVE (api base resolved by sdk/env), got absolute-looking: '${h.path}'`, h.file, h.line);
        continue;
    }
    if (/[{}]/.test(h.path)) {
        rep.warn(`endpoint path has a param placeholder '${h.path}' — verify it is interpolated at runtime (no double-write of the base)`, h.file, h.line);
        continue;
    }
    rep.pass(`${h.method} ${h.path} ` + (h.file ? `(${h.file})` : ''));
}
// Typed contract: model files exist (no `any` in data-services is a soft proxy for typed DTOs).
const ds = (0, common_1.dataServices)(pf);
for (const d of ds) {
    const lines = d.content.split('\n');
    lines.forEach((ln, i) => {
        if (/\bany\b/.test(ln) && !/\/\/|\*|\/\*/.test(ln.trim().slice(0, 2))) {
            rep.warn(`'any' used — prefer a typed DTO/model`, d.rel, i + 1);
        }
    });
}
console.log(`--- ${rep.failed} FAIL, ${rep.warns} WARN (${hits.length} endpoints) ---`);
process.exit(rep.failed || rep.warns ? 1 : 0);
