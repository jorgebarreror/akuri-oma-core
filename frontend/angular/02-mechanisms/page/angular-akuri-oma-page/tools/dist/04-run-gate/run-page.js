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
 * run-page.ts — Runner determinista del gate angular-akuri-oma-page.
 * Descubre la página/layout <pageRoot> y ejecuta las herramientas por dominio:
 *   --domain=structure (ÁREA A) y --domain=design (ÁREA B).
 * Controla por área: cualquier FAIL o WARN en un área = gate de ESA área FAIL
 * (las áreas nunca se mezclan; cada una tiene su propio veredicto).
 *
 * USAGE: node dist/run-page.js [--root=<modulesRoot>] [--domain=structure|design|both]
 *                              [--page=<stem-prefix>] [--kind=page|layout]
 * EXIT:  0 = todas las áreas solicitadas PASS (0 FAIL + 0 WARN), 1 = algún FAIL/WARN
 */
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const child_process_1 = require("child_process");
// tools dir: __dirname/.. — en modo raw (ts-node) es tools/ con los .ts; en modo
// compilado (node dist/...) es tools/dist/ con los .js. runTool() prefiere .js sobre .ts.
let TOOLS_DIR = path.resolve(__dirname, '..');
const DEFAULT_ROOT = path.resolve(TOOLS_DIR, '..', '..', '..', '..', 'src', 'app', 'modules'); // RAIZ MODULES
const DOMAINS = ['structure', 'design'];
function get(k) {
    const a = process.argv.slice(2);
    const x = a.find(s => s.startsWith('--' + k + '='));
    return x ? x.split('=')[1] : null;
}
const root = get('root') || DEFAULT_ROOT;
const domain = get('domain');
const page = get('page');
const kind = get('kind') || 'page';
// Normalize --domain: 'both' (or anything not in DOMAINS) = run every domain.
const domainsToRun = domain && DOMAINS.includes(domain) ? [domain] : DOMAINS;
function discoverPages(base) {
    const out = [];
    if (!fs.existsSync(base))
        return out;
    for (const mod of fs.readdirSync(base, { withFileTypes: true })) {
        if (!mod.isDirectory() || mod.name.startsWith('00-') || mod.name.startsWith('.'))
            continue;
        const pagesDir = path.join(base, mod.name, 'pages');
        if (fs.existsSync(pagesDir)) {
            for (const pg of fs.readdirSync(pagesDir, { withFileTypes: true })) {
                if (pg.isDirectory())
                    out.push(path.join(pagesDir, pg.name));
            }
        }
    }
    return out;
}
function discoverLayouts(base) {
    const out = [];
    const layoutsDir = path.join(base, '..', 'shared', 'layouts'); // src/app/shared/layouts
    if (fs.existsSync(layoutsDir)) {
        for (const l of fs.readdirSync(layoutsDir, { withFileTypes: true })) {
            if (l.isDirectory())
                out.push(path.join(layoutsDir, l.name));
        }
    }
    return out;
}
const CHECKS = {
    page: {
        structure: [
            '01-locate-page/check-locate-page.ts',
            '02-audit-architecture/check-page-shape.ts',
            '02-audit-architecture/check-universal-integrator.ts',
            '02-audit-architecture/check-routes.ts',
            '02-audit-architecture/check-layout-match.ts',
            '02-audit-architecture/check-section-architecture.ts',
            '02-audit-architecture/check-state-business.ts',
            '02-audit-architecture/check-functional-states.ts',
            '02-audit-architecture/check-data-deployment.ts',
            '02-audit-architecture/check-spec-drift.ts',
            '02-audit-architecture/check-section-content-origin.ts',
        ],
        design: [
            '03-audit-design/check-semantic-tokens.ts',
            '03-audit-design/check-component-usage.ts',
            '03-audit-design/check-icons.ts',
            '03-audit-design/check-no-hardcode.ts',
            '03-audit-design/check-dark-mode.ts',
            '03-audit-design/check-layout-contract.ts',
        ],
    },
    layout: {
        // A GLOBAL LAYOUT is NOT a page: no business/sections/spec-drift. It only owns
        // shape (kind=layout router-outlet), the ds-container chain, and the design contract.
        structure: [
            '02-audit-architecture/check-universal-integrator.ts',
        ],
        design: [
            '03-audit-design/check-semantic-tokens.ts',
            '03-audit-design/check-component-usage.ts',
            '03-audit-design/check-icons.ts',
            '03-audit-design/check-no-hardcode.ts',
            '03-audit-design/check-dark-mode.ts',
            '03-audit-design/check-layout-contract.ts',
        ],
    },
};
function runTool(scriptBase, pageRoot) {
    const scriptTs = path.join(TOOLS_DIR, scriptBase);
    const scriptJs = path.join(TOOLS_DIR, scriptBase.replace(/\.ts$/, '.js'));
    const compiled = fs.existsSync(scriptJs);
    const runner = compiled ? 'node' : tsNode;
    const script = compiled ? scriptJs : scriptTs;
    if (!fs.existsSync(script))
        return { fails: 0, warns: 0 };
    let out = '';
    try {
        out = String((0, child_process_1.execFileSync)(runner, [script, pageRoot, `--kind=${kind}`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }));
    }
    catch (e) {
        out = (e.stdout || '') + (e.stderr || '');
    }
    process.stdout.write(out);
    const fails = (out.match(/^FAIL:/gm) || []).length;
    const warns = (out.match(/^WARN:/gm) || []).length;
    return { fails, warns };
}
// ts-node binary: explicit --ts-node=<path>, else local to the mechanism, else PATH.
let tsNode = get('ts-node');
if (!tsNode) {
    const local = path.join(TOOLS_DIR, '..', 'node_modules', '.bin', 'ts-node');
    tsNode = fs.existsSync(local) ? local : 'ts-node';
}
const candidates = kind === 'layout' ? discoverLayouts(root) : discoverPages(root);
const targets = candidates.filter(p => (page ? p.includes(page) : true));
let totalFail = 0;
const audited = [];
for (const p of targets) {
    const stemName = path.basename(p);
    const orchestratorFile = kind === 'layout'
        ? path.join(p, stemName + '.layout.ts')
        : path.join(p, stemName + '.page.ts');
    if (!fs.existsSync(orchestratorFile))
        continue;
    audited.push(p);
    console.log(`\n=== AUDIT ${kind} ${stemName} (${p}) — RAIZ=${root} ===`);
    for (const dom of domainsToRun) {
        let fails = 0;
        let warns = 0;
        for (const c of (CHECKS[kind]?.[dom] ?? [])) {
            const r = runTool(c, p);
            fails += r.fails;
            warns += r.warns;
        }
        const gateStatus = fails === 0 && warns === 0 ? 'PASS' : 'FAIL';
        console.log(`--- GATE ${dom} (${kind === 'layout' ? 'layout' : 'página'} ${stemName}): ${gateStatus} — FAILs=${fails}, WARNs=${warns} ---`);
        totalFail += gateStatus === 'FAIL' ? 1 : 0;
    }
}
console.log(`\n--- RESUMEN: ${audited.length} ${kind}(s) auditadas, ${totalFail} área(s) FAIL ---`);
process.exit(totalFail ? 1 : 0);
