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
exports.walk = walk;
exports.loadPage = loadPage;
exports.dataServices = dataServices;
exports.reportsDir = reportsDir;
exports.declaredEndpoints = declaredEndpoints;
exports.scanEndpoints = scanEndpoints;
exports.usage = usage;
/**
 * lib/common.ts — shared helpers for the deterministic angular-akuri-endpoints-page tools.
 * Imports ONLY fs/path (no Angular, no HTTP) so it compiles with plain node/tsc.
 * Mirrors the proven angular-akuri-oma-page lib/common.ts, adapted to Stage-1 endpoint
 * evaluation: a page owns a data-service layer (business/state + business/data) that
 * declares the endpoints its route consumes; the tools audit that contract and run
 * Stage-1 functional evaluation against the live backend/swagger — NO graphical UI.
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
function loadPage(pageRoot) {
    const name = path.basename(pageRoot);
    const moduleRoot = path.dirname(path.dirname(pageRoot));
    const pfx = (p) => ({ rel: p, content: read(p) });
    const data = [];
    const state = [];
    const business = [];
    const sections = [];
    let page = null;
    for (const f of walk(pageRoot, ['.ts'])) {
        if (/[/\\]business[/\\]data[/\\]/.test(f))
            data.push(pfx(f));
        else if (/[/\\]business[/\\]state[/\\]/.test(f))
            state.push(pfx(f));
        else if (/[/\\]business[/\\]/.test(f))
            business.push(pfx(f));
        else if (/[/\\]sections[/\\]/.test(f))
            sections.push(pfx(f));
        else if (path.basename(f) === name + '.page.ts' || path.basename(f) === name + '.layout.ts')
            page = pfx(f);
    }
    const i18n = {};
    for (const f of walk(pageRoot, ['.json'])) {
        try {
            flattenKeys(JSON.parse(read(f)), '', i18n);
        }
        catch { /* noop */ }
    }
    const routes = walk(moduleRoot, ['.routes.ts']).map(pfx);
    return { name, root: pageRoot, page, data, state, business, sections, routes, i18n, moduleRoot };
}
function flattenKeys(o, prefix, out) {
    if (!o || typeof o !== 'object')
        return;
    for (const k of Object.keys(o)) {
        const p = prefix ? prefix + '.' + k : k;
        if (typeof o[k] === 'string')
            out[p] = o[k];
        else
            flattenKeys(o[k], p, out);
    }
}
/** Returns the page data-services (business/data/*.ts). Stage-1 audits these for endpoint contracts. */
function dataServices(pf) {
    return pf.data;
}
/** Canonical report site: docs/reports/report-<ts>/ — DIFFERENT from the structural docs/audits/
 *  of angular-akuri-oma-page (reports in a distinct folder, same docs tree). */
function reportsDir(pageRoot) {
    return path.join(pageRoot, 'docs', 'reports');
}
/** Declared endpoint contract for a page:
 *  - If docs/testing/endpoints/expectations.json exists it is the AUTHORITATIVE contract
 *    (used when the page consumes endpoints through an api-sdk: the real HTTP calls live in
 *    the sdk, not under <pageRoot>, so a static scan of the page folder finds nothing).
 *  - Otherwise fall back to scanEndpoints on the page data-services.
 *  Each expectations entry: { method, path, status?, body?, desc? }. */
function declaredEndpoints(pf) {
    const expFile = path.join(pf.root, 'docs', 'testing', 'endpoints', 'expectations.json');
    if (fs.existsSync(expFile)) {
        try {
            const arr = JSON.parse(fs.readFileSync(expFile, 'utf8'));
            if (Array.isArray(arr) && arr.length) {
                return arr.map(e => ({
                    method: String(e?.method ?? '').toUpperCase(),
                    path: String(e?.path ?? ''),
                    status: e?.status != null ? Number(e.status) : undefined,
                    body: e?.body,
                    desc: e?.desc,
                }));
            }
        }
        catch { /* malformed → fall through to scan */ }
    }
    return scanEndpoints(pf);
}
/** Deterministic scan of declared http calls in the page data-services. Supports the api-sdk
 *  style, HttpClient style (`this.http.<verb>(url)`), and fetch style (`fetch('/path' [,{method}])`)
 *  with multi-line options (method may live a few lines below the fetch( call). */
function scanEndpoints(pf) {
    const hits = [];
    for (const ds of dataServices(pf)) {
        const lines = ds.content.split('\n');
        lines.forEach((ln, idx) => {
            const lineNo = idx + 1;
            const f = /fetch\s*\(\s*[`'"]([^`'"]+)[`'"]/.exec(ln);
            if (f) {
                // method may appear on a later line inside the options object (up to 8 lines ahead)
                let method = 'get';
                for (let k = idx; k < Math.min(idx + 8, lines.length); k++) {
                    const m = /method\s*:\s*['"](get|post|put|patch|delete)['"]/i.exec(lines[k]);
                    if (m) {
                        method = m[1];
                        break;
                    }
                }
                hits.push({ method: method.toUpperCase(), path: f[1], file: ds.rel, line: lineNo });
                return;
            }
            const h = /this\.http\.(get|post|put|patch|delete)\(\s*[`'"]?([^`'",)]+)/i.exec(ln);
            if (h)
                hits.push({ method: h[1].toUpperCase(), path: h[2].trim(), file: ds.rel, line: lineNo });
        });
    }
    return hits;
}
function usage(tool, extras = '') {
    console.error(`USAGE: ts-node ${tool}.ts <pageRoot> [--module=<m>]${extras}`);
    process.exit(2);
}
