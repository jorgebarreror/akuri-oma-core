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
/** Tool: check-audit-summary — STEP 05. Verifies the latest run under docs/reports/ has a
 *  complete report: latest-stage1.json + gate-stage1.json with an explicit PASS verdict, and
 *  a 00-summary.md rendered by the how-to builder. EXIT 0=PASS, 1=FAIL, 2=usage. */
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const common_1 = require("../lib/common");
const pageRoot = process.argv[2];
if (!pageRoot) {
    console.error('USAGE: check-audit-summary.ts <pageRoot>');
    process.exit(2);
}
const rd = (0, common_1.reportsDir)(pageRoot);
let failed = false;
const need = ['gate-stage1.json', 'latest-stage1.json'];
for (const f of need) {
    if (!fs.existsSync(path.join(rd, f))) {
        console.log(`FAIL: missing ${f} under ${rd}`);
        failed = true;
    }
}
try {
    const gate = JSON.parse(fs.readFileSync(path.join(rd, 'gate-stage1.json'), 'utf8'));
    if (gate?.verdict !== 'PASS') {
        console.log(`FAIL: Stage-1 gate verdict is ${gate?.verdict} (expected PASS).`);
        failed = true;
    }
}
catch {
    console.log('FAIL: gate-stage1.json unreadable.');
    failed = true;
}
if (!fs.existsSync(path.join(rd, '00-summary.md'))) {
    console.log(`FAIL: no 00-summary.md rendered under ${rd} — run the how-to-report builder.`);
    failed = true;
}
console.log(failed ? 'SUMMARY: report incomplete.' : `SUMMARY: Stage-1 report complete under ${rd}.`);
process.exit(failed ? 1 : 0);
