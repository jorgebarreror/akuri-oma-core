#!/usr/bin/env ts-node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/** Tool: check-stage1-gate — STEP 01 (HARD ENTRY for Stage 2). The real page must NEVER be
 *  opened unless Stage-1 (endpoints) gate is PASS. Reads docs/reports/gate-stage1.json
 *  (written by angular-akuri-endpoints-page). ABORT unless verdict === 'PASS'.
 *  EXIT 0=PASS, 1=FAIL (gated), 2=usage. */
const common_1 = require("../lib/common");
const pageRoot = process.argv[2];
if (!pageRoot) {
    console.error('USAGE: check-stage1-gate.ts <pageRoot>');
    process.exit(2);
}
const v = (0, common_1.stage1Gate)(pageRoot);
if (v === 'PASS') {
    console.log(`PASS: Stage-1 gate PASS — Stage 2 (real page) authorized.`);
    process.exit(0);
}
if (v === 'FAIL') {
    console.log(`FAIL: Stage-1 gate FAIL — no abrir la página real hasta remediar endpoints. ABORT.`);
}
else {
    console.log(`FAIL: Stage-1 gate marker MISSING — ejecutar angular-akuri-endpoints-page primero. ABORT.`);
}
process.exit(1);
