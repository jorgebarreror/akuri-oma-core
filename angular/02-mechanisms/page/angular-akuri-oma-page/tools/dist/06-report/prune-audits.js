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
 * Tool: check-audits-count — STEP 09/archivo. Keeps docs/audits/ bounded: at most 3 dated run
 * folders; older runs are archived into <pageRoot>/_archive/legacy-audit-archive/ (rule
 * audit-immutability: never delete evidence, only archive).
 * USAGE: ts-node prune-audits.ts <pageRoot> [--max=3] [--dry-run]
 * EXIT:  0 = OK, 1 = error
 */
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const pageRoot = process.argv[2];
const max = parseInt((process.argv.find(a => a.startsWith('--max=')) || '--max=3').slice('--max='.length), 10) || 3;
const dryRun = process.argv.slice(2).includes('--dry-run');
if (!pageRoot) {
    console.error('USAGE: prune-audits.ts <pageRoot> [--max=3] [--dry-run]');
    process.exit(2);
}
const audits = path.join(pageRoot, 'docs', 'audits');
if (!fs.existsSync(audits)) {
    console.log('PASS: no docs/audits/ — nothing to prune.');
    process.exit(0);
}
const RUN_RE = /^audit-\d{8}-\d{6}$/;
const runs = fs.readdirSync(audits, { withFileTypes: true })
    .filter(e => e.isDirectory() && RUN_RE.test(e.name))
    .map(e => e.name)
    .sort();
const toArchive = runs.slice(0, Math.max(0, runs.length - max));
if (toArchive.length === 0) {
    console.log(`PASS: ${runs.length} run folder(s) — dentro del límite (${max}).`);
    process.exit(0);
}
const archiveRoot = path.join(pageRoot, '_archive', 'legacy-audit-archive');
if (!dryRun)
    fs.mkdirSync(archiveRoot, { recursive: true });
for (const r of toArchive) {
    const from = path.join(audits, r);
    const to = path.join(archiveRoot, r);
    if (dryRun) {
        console.log(`DRY-RUN: archive ${r} → _archive/legacy-audit-archive/`);
        continue;
    }
    fs.renameSync(from, to);
    console.log(`ARCHIVED: ${r} → _archive/legacy-audit-archive/`);
}
console.log(`PASS: ${toArchive.length} old run(s) archived, ${max} kept.`);
