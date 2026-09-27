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
 * Tool: check-layout-match — rule layout-match (DOMAIN: structure — ÁREA A)
 * "The layout is POSITIONAL, declared by the MOUNT CHAIN in app.routes.ts:
 *  the URL's first static segment after the domain is the layout segment
 *  (e.g. /main/... → main-layout, /auth/... → auth-layout). A module does not
 *  declare its layout; pageMetadata.layout must equal the layout resolved from
 *  the mount chain. Dynamic top-level segments (':param') fall back to the
 *  parent route's component name (TunnelLayout → tunnel-layout)."
 * USAGE: ts-node check-layout-match.ts <pageRoot>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage
 */
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const common_1 = require("../lib/common");
const arg = process.argv[2];
if (!arg)
    (0, common_1.usage)('check-layout-match');
const pf = (0, common_1.loadPage)(arg);
const rep = new common_1.Reporter('check-layout-match', pf.name, 'structure');
const declared = (pf.page?.content?.match(/layout\s*:\s*['"]([^'"]+)['"]/) || [])[1] ?? '';
if (!declared) {
    rep.fail('pageMetadata.layout ausente — no se puede validar coherencia de layout.');
    process.exit(1);
}
const moduleName = path.basename(pf.moduleRoot);
const moduleRoutesPath = path.join(pf.moduleRoot, `${moduleName}.routes.ts`);
// Find app.routes.ts walking up from the module root.
function findAppRoutes() {
    let dir = pf.moduleRoot;
    for (let i = 0; i < 8; i++) {
        const cand = path.join(dir, 'app.routes.ts');
        if (fs.existsSync(cand))
            return cand;
        const parent = path.dirname(dir);
        if (parent === dir)
            return null;
        dir = parent;
    }
    return null;
}
const appRoutes = findAppRoutes();
function resolveRef(currentFile, ref) {
    // Strip query/alias hint? refs are relative imports e.g. './modules/main.routes'.
    if (ref.startsWith('.'))
        return path.join(path.dirname(currentFile), ref.split('\?')[0]) + '.ts';
    return ref;
}
// BFS over loadChildren from a routes file; returns ALL top-level layout chains
// (URL segment and/or component) that transitively lazy-load this module.
function topLevelLayouts() {
    if (!appRoutes || !fs.existsSync(appRoutes))
        return [];
    const ac = fs.readFileSync(appRoutes, 'utf8');
    const extract = (block) => ({
        path: (block.match(/path\s*:\s*['"]([^'"]+)['"]/) || [])[1],
        comp: (block.match(/component\s*:\s*([\w$]+)/) || [])[1],
        lazy: (block.match(/loadChildren\s*:\s*\(\)\s*=>\s*import\(['"]([^'"]+)['"]\)/) || [])[1],
    });
    const found = [];
    const seen = new Set([appRoutes]);
    const segmentOrComponent = (p, c) => {
        const firstSeg = p.split('/').filter(Boolean)[0];
        // No ':' anywhere in the top path → URL-segment layout (e.g. /main/… → main-layout).
        // Any ':param' → fall back to the component name (TunnelLayout → tunnel-layout).
        if (firstSeg && !p.includes(':'))
            return { segment: firstSeg };
        return { component: c };
    };
    // Seed only TOP-LEVEL blocks: only these can be layout boundaries of app.routes.
    const queue = (ac.match(/\{[^{}]*\}/g) || []).map(raw => ({ raw, file: appRoutes, topLevel: true }));
    while (queue.length) {
        const { raw, file, topLevel } = queue.shift();
        const { path: seg, comp, lazy } = extract(raw);
        if (!seg && !lazy)
            continue;
        if (lazy) {
            const target = resolveRef(file, lazy);
            const isDirect = lazy.includes(`${moduleName}.routes`) || lazy.endsWith(`/${moduleName}.routes`);
            if (topLevel && (isDirect || seg?.startsWith(`'${moduleName}`))) {
                const r = segmentOrComponent(seg, comp);
                if (!found.some(e => e.segment === r.segment && e.component === r.component))
                    found.push(r);
            }
            if (fs.existsSync(target) && !seen.has(target)) {
                seen.add(target);
                const child = fs.readFileSync(target, 'utf8');
                if (topLevel && (child.includes(`${moduleName}.routes`) || child.includes(`path: '${moduleName}'`) || child.includes(`/${moduleName}/`))) {
                    const r = segmentOrComponent(seg, comp);
                    if (!found.some(e => e.segment === r.segment && e.component === r.component))
                        found.push(r);
                }
                for (const bm of child.matchAll(/\{[^{}]*\}/g)) {
                    if (/loadChildren/.test(bm[0]))
                        queue.push({ raw: bm[0], file: target, topLevel: false });
                }
            }
        }
    }
    return found;
}
const chains = topLevelLayouts();
const expected = chains.map(c => c.segment ? `${c.segment}-layout`
    : c.component ? c.component.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/-?[Ll]ayout$/, '').toLowerCase() + '-layout'
        : null).filter((x) => !!x);
if (expected.length === 0) {
    rep.info(`No se pudo resolver la cadena de montaje del módulo '${moduleName}' en app.routes.ts.`);
    process.exit(0);
}
if (!expected.includes(declared)) {
    rep.fail(`pageMetadata.layout '${declared}' no está en los layout de la cadena de montaje del módulo: [${expected.join(', ')}].`, pf.page?.rel);
}
else {
    rep.pass(`pageMetadata.layout '${declared}' coincide con una cadena de montaje del módulo.`);
}
process.exit(rep.failed ? 1 : 0);
