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
 * Tool: check-audit-summary — STEP 09. Verifies the latest dated run folder under
 * <pageRoot>/docs/audits/ has an immutable, complete 00-summary.md (STEPS 01-09).
 * USAGE: ts-node check-audit-summary.ts <pageRoot>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage
 */
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const pageRoot = process.argv[2];
if (!pageRoot) {
    console.error('USAGE: check-audit-summary.ts <pageRoot>');
    process.exit(2);
}
const audits = path.join(pageRoot, 'docs', 'audits');
if (!fs.existsSync(audits)) {
    console.log('FAIL: <pageRoot>/docs/audits/ missing. Aborting report step.');
    process.exit(1);
}
const RUN_RE = /^audit-\d{8}-\d{6}$/;
const runs = fs.readdirSync(audits, { withFileTypes: true })
    .filter(e => e.isDirectory() && RUN_RE.test(e.name))
    .map(e => e.name)
    .sort();
if (runs.length === 0) {
    console.log('FAIL: no dated run folder (audit-YYYYMMDD-HHMMSS).');
    process.exit(1);
}
const latest = runs[runs.length - 1];
const summary = path.join(audits, latest, '00-summary.md');
if (!fs.existsSync(summary)) {
    console.log(`FAIL: ${latest}/00-summary.md missing.`);
    process.exit(1);
}
const c = fs.readFileSync(summary, 'utf8');
const prompts = ['STEP 01', 'STEP 02', 'STEP 03', 'STEP 04', 'STEP 05', 'STEP 06', 'STEP 07', 'STEP 08', 'STEP 09'];
const missing = prompts.filter(s => !c.includes(s));
if (missing.length > 0) {
    console.log(`FAIL: complete summary missing steps: ${missing.join(', ')}.`);
    process.exit(1);
}
console.log(`PASS: latest run ${latest}/00-summary.md complete (STEPS 01-09).`);
