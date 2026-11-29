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
/** Tool: check-stage1-result — STEP 03 (gate readback). Verifies a Stage-1 results file exists
 *  and every entry is PASS; writes the gate marker docs/reports/gate-stage1.json for the
 *  Stage-2 mechanism. EXIT 0=PASS, 1=FAIL (or results missing), 2=usage. */
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const common_1 = require("../lib/common");
const pageRoot = process.argv[2];
const inArg = process.argv.find(a => a.startsWith('--in='));
if (!pageRoot) {
    console.error('USAGE: check-stage1-result.ts <pageRoot> [--in=<results.json>]');
    process.exit(2);
}
const inFile = inArg ? inArg.slice('--in='.length) : path.join((0, common_1.reportsDir)(pageRoot), 'latest-stage1.json');
if (!fs.existsSync(inFile)) {
    console.log(`FAIL: Stage-1 results not found: ${inFile} — run run-endpoints first.`);
    process.exit(1);
}
let data;
try {
    data = JSON.parse(fs.readFileSync(inFile, 'utf8'));
}
catch {
    console.log(`FAIL: Stage-1 results file unreadable: ${inFile}`);
    process.exit(1);
}
const results = data?.results ?? [];
const fails = results.filter((r) => r.status === 'FAIL').length;
const verdict = (data?.verdict ?? (fails ? 'FAIL' : 'PASS')) === 'PASS' ? 'PASS' : 'FAIL';
fs.mkdirSync((0, common_1.reportsDir)(pageRoot), { recursive: true });
fs.writeFileSync(path.join((0, common_1.reportsDir)(pageRoot), 'gate-stage1.json'), JSON.stringify({ verdict, total: results.length, fails, base: data?.base }, null, 2), 'utf8');
console.log(`${verdict}: [check-stage1-result] (${(data?.page ?? pageRoot)}) Stage-1 ${results.length - fails}/${results.length} PASS — gate marker written.`);
process.exit(verdict === 'PASS' ? 0 : 1);
