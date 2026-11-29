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
exports.findLine = findLine;
exports.read = read;
exports.walk = walk;
exports.loadDsContract = loadDsContract;
exports.loadPage = loadPage;
exports.universalIntegrator = universalIntegrator;
exports.collectTemplates = collectTemplates;
exports.containerTree = containerTree;
exports.subtreeForRole = subtreeForRole;
exports.usage = usage;
/**
 * lib/common.ts — shared helpers for the deterministic angular-akuri-oma-page tools.
 * Imports ONLY fs/path/regex (no Angular, no HTTP) so it compiles with plain node/tsc.
 * Mirrors the proven invesnetwork 00-audit lib/common.ts.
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
function findLine(content, re) {
    const m = re.exec(content);
    if (!m)
        return undefined;
    return content.slice(0, m.index).split('\n').length;
}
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
    if (!fs.existsSync(dir))
        return out;
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, e.name);
        if (e.isDirectory())
            out.push(...walk(full, extensions));
        else if (extensions.some(x => e.name.endsWith(x)))
            out.push(full);
    }
    return out;
}
/** Loads ds.contract.json: first from the mechanism's own tools/03-audit-design/ (the contract
 *  lives here, not in the audited frontend), then climbing up the tree from startDir. */
function loadDsContract(startDir) {
    const mechContract = path.join(__dirname, '..', '03-audit-design', 'ds.contract.json');
    if (fs.existsSync(mechContract))
        return JSON.parse(fs.readFileSync(mechContract, 'utf8'));
    let dir = startDir;
    for (let i = 0; i < 12; i++) {
        const c = path.join(dir, '03-audit-design', 'ds.contract.json');
        if (fs.existsSync(c))
            return JSON.parse(fs.readFileSync(c, 'utf8'));
        const parent = path.dirname(dir);
        if (parent === dir)
            break;
        dir = parent;
    }
    throw new Error('ds.contract.json not found (mechanism tools/03-audit-design/ nor climbing from ' + startDir + ')');
}
function loadPage(pageRoot) {
    const name = path.basename(pageRoot);
    const moduleRoot = path.dirname(path.dirname(pageRoot));
    const pfx = (p) => ({ rel: p, content: read(p) });
    const integrators = [];
    const sections = [];
    const ui = [];
    const business = [];
    let page = null;
    for (const f of walk(pageRoot, ['.ts'])) {
        if (/\.integrator\.ts$/.test(f))
            integrators.push(pfx(f));
        else if (/\/sections\//.test(f))
            sections.push(pfx(f));
        else if (/\/business\//.test(f))
            business.push(pfx(f));
        else if (path.basename(f) === name + '.page.ts' || path.basename(f) === name + '.layout.ts')
            page = pfx(f);
        else
            ui.push(pfx(f));
    }
    const i18n = {};
    for (const f of walk(pageRoot, ['.json'])) {
        try {
            flattenKeys(JSON.parse(read(f)), '', i18n);
        }
        catch { /* noop */ }
    }
    const routes = walk(moduleRoot, ['.routes.ts']).map(pfx);
    return { name, root: pageRoot, page, integrators, sections, ui, business, routes, i18n, moduleRoot };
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
function universalIntegrator(pf) {
    return pf.integrators.find(i => /universal\.integrator\.ts/.test(i.rel)) ?? pf.integrators[0] ?? null;
}
/** Returns every page template: inline `template:` blocks from .ts plus raw .html files
 *  walked from pageRoot (specs excluded). Shared by all template-scanning checks. */
function collectTemplates(pf) {
    const out = [];
    for (const f of walk(pf.root, ['.html', '.ts'])) {
        const b = path.basename(f);
        if (b.endsWith('.spec.ts') || b.includes('.section.'))
            continue;
        const c = read(f);
        if (path.extname(f) === '.ts') {
            out.push(...Array.from(c.matchAll(/template:\s*`([\s\S]*?)`/g)).map(m => m[1]));
        }
        else {
            out.push(c);
        }
    }
    return out.join('\n');
}
/** Parses the ds-container NESTING from the joined templates using a tag stack.
 *  Returns every ds-container element flattened with its level (kind), depth
 *  (0 = page) and the src line where it opens. Self-closing and normal elements
 *  both supported. The level is read from the canonical `kind` attribute; the
 *  legacy `role` attribute is accepted as a fallback. */
function containerTree(templates) {
    const nodes = [];
    let depth = 0;
    const tokenRe = /<(\/?)\s*ds-container\b([^>]*?)(\/?)>/g;
    let m;
    while ((m = tokenRe.exec(templates))) {
        const close = m[1] === '/';
        const attrs = m[2];
        const selfClose = m[3] === '/';
        const kindMatch = attrs.match(/kind\s*=\s*['"]([a-zA-Z0-9-]+)['"]/)
            ?? attrs.match(/role\s*=\s*['"]([a-zA-Z0-9-]+)['"]/);
        const line = 1 + (templates.slice(0, m.index).match(/\n/g)?.length ?? 0);
        if (close) {
            depth = Math.max(0, depth - 1);
        }
        else {
            nodes.push({ role: kindMatch?.[1] ?? '', depth, line });
            if (!selfClose)
                depth++;
        }
    }
    return nodes;
}
/** Exact ds-container subtree extraction: returns the element block (outer tags included)
 *  for the FIRST ds-container matching the role rest, or null. Use for partial templates
 *  where only one container family exists. */
function subtreeForRole(templates, tag, rest) {
    const re = new RegExp(`<${tag}[^>]*${rest}`, 'm');
    const start = templates.search(re);
    if (start === -1)
        return null;
    const blockRe = /<(\/?)\s*ds-container\b[^>]*(\/?)>/g;
    blockRe.lastIndex = start;
    let depth = 0;
    let end = -1;
    let m;
    while ((m = blockRe.exec(templates))) {
        if (m[1] === '/') {
            depth--;
            if (depth === 0) {
                end = blockRe.lastIndex;
                break;
            }
        }
        else {
            if (m[2] !== '/')
                depth++;
        }
    }
    if (end === -1)
        return null;
    return templates.slice(start, end);
}
function usage(tool, extras = '') {
    console.error(`USAGE: ts-node ${tool}.ts <pageRoot> [--module=<m>]${extras}`);
    process.exit(2);
}
