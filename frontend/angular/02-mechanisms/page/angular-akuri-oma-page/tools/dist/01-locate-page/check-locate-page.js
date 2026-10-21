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
/** Tool: check-locate-page — STEP 01. Verifies the page/layout orchestrator file exists and the root is non-empty; also verifies the CONTAINER MODULE is AUTHORIZED (unique name). HARD ENTRY: the page's canonical docs/info (01-04) must exist — docs/info is the spec-drift source (decl==built). EXIT 0=PASS, 1=FAIL, 2=usage. */
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const pageRoot = process.argv[2];
const kind = (process.argv.find(a => a.startsWith('--kind=')) || '--kind=page').slice('--kind='.length);
if (!pageRoot) {
    console.error('USAGE: check-locate-page.ts <pageRoot> [--kind=page|layout]');
    process.exit(2);
}
const stem = path.basename(pageRoot);
const ext = kind === 'layout' ? '.layout.ts' : '.page.ts';
const orchestrator = path.join(pageRoot, stem + ext);
let failed = false;
if (!fs.existsSync(orchestrator)) {
    console.log(`FAIL: ${kind} orchestrator missing: ${orchestrator}`);
    failed = true;
}
if (fs.readdirSync(pageRoot).length === 0) {
    console.log(`FAIL: ${pageRoot} is empty. Nothing to audit.`);
    failed = true;
}
if (kind === 'page') {
    // HARD ENTRY: docs/info is the page spec (structural + data-origin + DS used + section
    // list). Without it there is nothing to spec-drift against → ABORT.
    const infoDir = path.join(pageRoot, 'docs', 'info');
    const need = ['01-purpose.md', '02-strategies.md', '03-capabilities.md', '04-coherence.md'];
    const missingInfo = need.filter(f => !fs.existsSync(path.join(infoDir, f)));
    if (missingInfo.length > 0) {
        console.log(`FAIL: docs/info canónico de la página incompleto — faltan ${missingInfo.join(', ')}. HARD ENTRY (decl==built).`);
        failed = true;
    }
    else {
        console.log(`PASS: docs/info canónico presente (${need.length}/4) — fuente del spec-drift.`);
    }
}
// Container-module authorization: a page lives inside a module (parent folder,
// the one owning the <module>.routes.ts marker). The module name must be UNIQUE
// across src/app — two+ <name>.routes.ts = duplicate module, ABORT FIRST.
const appRoot = findAppRoot(pageRoot);
const moduleName = findContainerModule(pageRoot);
if (appRoot && moduleName) {
    const dup = [];
    const walk = (dir) => {
        for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
            const p = path.join(dir, e.name);
            if (e.isDirectory())
                walk(p);
            else if (e.name === `${moduleName}.routes.ts`)
                dup.push(path.relative(appRoot, p));
        }
    };
    walk(appRoot);
    if (dup.length > 1) {
        console.log(`FAIL: módulo '${moduleName}' repetido (${dup.length}×) — ${dup.join(', ')}. ABORT: nombre no único.`);
        failed = true;
    }
}
if (failed)
    process.exit(1);
console.log(`PASS: ${kind} '${stem}' located, non-empty, módulo contenedor '${moduleName ?? '?'}' único.`);
function findAppRoot(start) {
    let dir = start;
    for (let i = 0; i < 8; i++) {
        if (fs.existsSync(path.join(dir, 'app.routes.ts')))
            return dir;
        const parent = path.dirname(dir);
        if (parent === dir)
            return null;
        dir = parent;
    }
    return null;
}
function findContainerModule(start) {
    let dir = path.dirname(start);
    for (let i = 0; i < 6; i++) {
        const base = path.basename(dir);
        if (fs.existsSync(path.join(dir, `${base}.routes.ts`)))
            return base;
        const parent = path.dirname(dir);
        if (parent === dir)
            return null;
        dir = parent;
    }
    return null;
}
