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
/** Tool: prune-reports — STEP 05. Keeps only the --max most recent dated run folders under
 *  <pageRoot>/docs/reports/report-<ts>/; older runs are ARCHIVED under _archive/legacy-reports-
 *  archive/ (never deleted), keeping docs/reports bounded. EXIT 0=PASS, 2=usage. */
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const pageRoot = process.argv[2];
const maxArg = process.argv.find(a => a.startsWith('--max='));
if (!pageRoot) {
    console.error('USAGE: prune-reports.ts <pageRoot> [--max 3]');
    process.exit(2);
}
const max = maxArg ? Number(maxArg.slice('--max='.length)) : 3;
const rd = path.join(pageRoot, 'docs', 'reports');
if (!fs.existsSync(rd)) {
    console.log('PASS: no reports dir to prune.');
    process.exit(0);
}
const runs = fs.readdirSync(rd, { withFileTypes: true })
    .filter(e => e.isDirectory() && /^report-\d{8}-\d{6}$/.test(e.name))
    .map(e => e.name)
    .sort();
const archive = path.join(rd, '_archive', 'legacy-reports-archive');
let moved = 0;
for (const name of runs.slice(0, Math.max(0, runs.length - max))) {
    fs.mkdirSync(archive, { recursive: true });
    fs.renameSync(path.join(rd, name), path.join(archive, name));
    moved++;
}
console.log(`PASS: ${runs.length - moved}/${runs.length} runs kept; ${moved} archived under _archive/legacy-reports-archive/.`);
process.exit(0);
