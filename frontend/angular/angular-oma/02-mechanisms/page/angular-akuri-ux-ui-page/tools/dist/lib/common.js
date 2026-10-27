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
exports.Reporter = void 0;
exports.read = read;
exports.loadPage = loadPage;
exports.walk = walk;
exports.uxuiSpec = uxuiSpec;
exports.reportsDir = reportsDir;
exports.stage1Gate = stage1Gate;
exports.usage = usage;
/**
 * lib/common.ts — shared helpers for the deterministic angular-akuri-ux-ui-page tools.
 * Imports ONLY fs/path (no Angular, no browser) so it compiles with plain node/tsc.
 * Mirrors the proven angular-akuri-oma-page lib/common.ts, adapted to Stage-2 UX/UI
 * evaluation: BEFORE opening the real page, Stage-1 (endpoint) gate MUST be PASS; the
 * page's ui-ux spec (docs/testing/ui-ux/spec.md or docs/ui-ux/) drives the scenarios.
 */
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
class Reporter {
    tool;
    page;
    domain;
    failed = 0;
    warns = 0;
    constructor(tool, page, domain) {
        this.tool = tool;
        this.page = page;
        this.domain = domain;
    }
    add(v, message, file, line) {
        const loc = file ? ` @ ${file}${line ? ':' + line : ''}` : '';
        console.log(`${v}: [${this.tool}/${this.domain}] (${this.page})${message}${loc}`);
        if (v === 'FAIL')
            this.failed++;
        if (v === 'WARN')
            this.warns++;
    }
    pass(message, file) { this.add('PASS', message, file); }
    fail(message, file, line) { this.add('FAIL', message, file, line); }
    warn(message, file, line) { this.add('WARN', message, file, line); }
    info(message, file) { this.add('INFO', message, file); }
}
exports.Reporter = Reporter;
function read(rel) {
    try {
        return fs.readFileSync(rel, 'utf8');
    }
    catch {
        return '';
    }
}
function loadPage(pageRoot) {
    const name = path.basename(pageRoot);
    const moduleRoot = path.dirname(path.dirname(pageRoot));
    const pfx = (p) => ({ rel: p, content: read(p) });
    const sections = [];
    const ui = [];
    let page = null;
    for (const f of walk(pageRoot, ['.ts'])) {
        if (/[/\\]sections[/\\]/.test(f))
            sections.push(pfx(f));
        else if (path.basename(f) === name + '.page.ts')
            page = pfx(f);
        else
            ui.push(pfx(f));
    }
    const routes = walk(moduleRoot, ['.routes.ts']).map(pfx);
    return { name, root: pageRoot, page, sections, ui, routes, moduleRoot };
}
function walk(dir, extensions) {
    const out = [];
    let entries;
    try {
        entries = fs.readdirSync(dir, { withFileTypes: true });
    }
    catch {
        return out;
    } // unreadable dir (e.g. /tmp/snap-private-tmp) → skip
    for (const e of entries) {
        const full = path.join(dir, e.name);
        if (e.isDirectory())
            out.push(...walk(full, extensions));
        else if (extensions.some(x => e.name.endsWith(x)))
            out.push(full);
    }
    return out;
}
/** Localize the canonical ui-ux spec: docs/testing/ui-ux/spec.md (primary) or docs/ui-ux/ (legacy). */
function uxuiSpec(pageRoot) {
    const prim = path.join(pageRoot, 'docs', 'testing', 'ui-ux', 'spec.md');
    if (fs.existsSync(prim))
        return prim;
    const legacyDir = path.join(pageRoot, 'docs', 'ui-ux');
    if (fs.existsSync(legacyDir)) {
        const files = walk(legacyDir, ['.md']);
        if (files.length)
            return files[0];
    }
    return prim; // caller reports missing
}
/** Canonical report site: docs/reports/report-<ts>/ — DIFFERENT from structural audits. */
function reportsDir(pageRoot) {
    return path.join(pageRoot, 'docs', 'reports');
}
/** Reads the Stage-1 gate marker. Returns 'PASS' | 'FAIL' | 'MISSING'. The runner writes
 *  docs/reports/gate-stage1.json with {"verdict":"PASS|FAIL"} via the endpoints mechanism. */
function stage1Gate(pageRoot) {
    const marker = path.join(pageRoot, 'docs', 'reports', 'gate-stage1.json');
    try {
        const obj = JSON.parse(read(marker));
        return obj?.verdict === 'PASS' ? 'PASS' : 'FAIL';
    }
    catch {
        return 'MISSING';
    }
}
function usage(tool, extras = '') {
    console.error(`USAGE: ts-node ${tool}.ts <pageRoot> [--module=<m>]${extras}`);
    process.exit(2);
}
