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
/** Tool: run-uxui-gate — STEP 04. Deterministic gate across the UX/UI evaluation:
 *  ÁREA A (structure) requires 0 FAIL + 0 WARN from check-uxui-structure + check-no-double-write;
 *  ÁREA B (functional Stage-2 run) runs run-uxui + check-stage2-result and requires 0 FAIL.
 *  Also enforces the HARD ENTRY: Stage-1 gate PASS before any run. EXIT 0=both PASS, 1=FAIL, 2=usage. */
const child_process_1 = require("child_process");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const common_1 = require("../lib/common");
const pageRoot = process.argv[2];
const rootArg = process.argv.find(a => a.startsWith('--root='));
if (!pageRoot) {
    console.error('USAGE: run-uxui-gate.ts <pageRoot> [--root=<mechanismRoot>]');
    process.exit(2);
}
const root = rootArg ? rootArg.slice('--root='.length) : path.resolve(__dirname, '..', '..');
// HARD ENTRY: never open the real page without Stage-1 PASS.
if ((0, common_1.stage1Gate)(pageRoot) !== 'PASS') {
    console.log(`FAIL: Stage-1 gate NOT PASS — Stage 2 (página real) BLOQUEADA. ABORT.`);
    process.exit(1);
}
function runTool(toolRel, extraArgs = []) {
    const js = toolRel.replace(/\.ts$/, '.js');
    const compiled = fs.existsSync(path.join(root, 'tools', 'dist', js));
    const bin = compiled ? 'node' : 'ts-node';
    const script = compiled ? path.join(root, 'tools', 'dist', js) : path.join(root, 'tools', toolRel);
    let out = '';
    try {
        out = String((0, child_process_1.execFileSync)(bin, [script, pageRoot, ...extraArgs], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }));
    }
    catch (e) {
        out = (e.stdout || '') + (e.stderr || '');
    }
    if (out)
        process.stdout.write(out + '\n');
    return { fails: (out.match(/^FAIL:/gm) || []).length, warns: (out.match(/^WARN:/gm) || []).length };
}
let totalFail = 0;
let failsA = 0, warnsA = 0;
for (const t of ['02-audit/check-uxui-structure.ts', '02-audit/check-no-double-write.ts']) {
    const r = runTool(t);
    failsA += r.fails;
    warnsA += r.warns;
}
const gateA = failsA === 0 && warnsA === 0 ? 'PASS' : 'FAIL';
console.log(`--- GATE ÁREA A (structure/UX): ${gateA} — FAILs=${failsA}, WARNs=${warnsA} ---`);
if (gateA === 'FAIL')
    totalFail++;
const outFile = path.join(pageRoot, 'docs', 'reports', 'latest-stage2.json');
const rr = runTool('03-run/run-uxui.ts', [`--out=${outFile}`]);
const readback = runTool('03-run/check-stage2-result.ts', [`--in=${outFile}`]);
const gateBFail = rr.fails > 0 || readback.fails > 0;
console.log(`--- GATE ÁREA B (functional Stage-2): ${gateBFail ? 'FAIL' : 'PASS'} ---`);
if (gateBFail)
    totalFail++;
console.log(`\n--- RESUMEN: ${totalFail} área(s) FAIL (página ${path.basename(pageRoot)}) ---`);
process.exit(totalFail ? 1 : 0);
