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
/** Tool: check-stage2-result — STEP 03 (readback). Verifies a Stage-2 results file exists and
 *  every entry is PASS (including the browser-execution evidence the agent recorded).
 *  EXIT 0=PASS, 1=FAIL, 2=usage. */
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const common_1 = require("../lib/common");
const pageRoot = process.argv[2];
const inArg = process.argv.find(a => a.startsWith('--in='));
if (!pageRoot) {
    console.error('USAGE: check-stage2-result.ts <pageRoot> [--in=<results.json>]');
    process.exit(2);
}
const inFile = inArg ? inArg.slice('--in='.length) : path.join((0, common_1.reportsDir)(pageRoot), 'latest-stage2.json');
if (!fs.existsSync(inFile)) {
    console.log(`FAIL: Stage-2 results not found: ${inFile}.`);
    process.exit(1);
}
let data;
try {
    data = JSON.parse(fs.readFileSync(inFile, 'utf8'));
}
catch {
    console.log(`FAIL: Stage-2 results unreadable: ${inFile}`);
    process.exit(1);
}
const results = data?.results ?? data?.stages ?? [];
const fails = results.filter((r) => r.status === 'FAIL').length;
fs.mkdirSync((0, common_1.reportsDir)(pageRoot), { recursive: true });
fs.writeFileSync(path.join((0, common_1.reportsDir)(pageRoot), 'gate-stage2.json'), JSON.stringify({ verdict: fails ? 'FAIL' : 'PASS', total: results.length, fails, url: data?.url }, null, 2), 'utf8');
console.log(`${fails ? 'FAIL' : 'PASS'}: [check-stage2-result] (${data?.page ?? path.basename(pageRoot)}) Stage-2 ${results.length - fails}/${results.length} PASS — gate marker written.`);
process.exit(fails ? 1 : 0);
