#!/usr/bin/env ts-node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Tool: check-routes — rule wiring (DOMAIN: structure — ÁREA A)
 * "The page is wired into the module routes: <module>.routes.ts exists, the page is lazily
 *  referenced (loadComponent/loadChildren), and pageMetadata.route resolves against the
 *  configured route path, segment by segment. ROUTE PATHS ARE FREE SLUGS: the page folder
 *  maps to any slug, with :params allowed — the page is NOT forced to match the folder name."
 * USAGE: ts-node check-routes.ts <pageRoot> [--module=<name>]
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage
 */
const common_1 = require("../lib/common");
const arg = process.argv[2];
const moduleName = (process.argv.find(a => a.startsWith('--module=')) || '').slice('--module='.length);
if (!arg)
    (0, common_1.usage)('check-routes', '[--module=<name>]');
const pf = (0, common_1.loadPage)(arg);
const rep = new common_1.Reporter('check-routes', pf.name, 'structure');
if (pf.routes.length === 0) {
    rep.fail('No <module>.routes.ts en el módulo padre.');
    process.exit(1);
}
const stem = pf.name;
let wired = false;
for (const r of pf.routes) {
    if (r.content.includes(`${stem}/${stem}.page`) || r.content.includes(`${stem}/${stem}.layout`)) {
        wired = true;
        rep.pass(`Referenciada en ${r.rel}.`);
        if (!/loadComponent|loadChildren/.test(r.content)) {
            rep.warn(`Referencia NO lazy en ${r.rel} (esperaba loadComponent/loadChildren).`);
        }
        else
            rep.pass('Carga lazy.');
    }
}
if (!wired) {
    rep.fail(`Page '${pf.name}' no está wireada en las rutas del módulo.`);
}
// Route path (free slug) configured for this page, vs pageMetadata.route.
const declaredMeta = pf.page?.content ?? '';
const metaRoute = (declaredMeta.match(/route\s*:\s*['"]([^'"]+)['"]/) || [])[1] ?? '';
if (!metaRoute) {
    rep.info('pageMetadata.route ausente — no se puede validar la coherencia de ruta.');
}
else {
    // Find the configured path for this page in the module routes.
    // Strategy: locate the import const for './pages/<stem>/<stem>.page', then find
    // the route object { path: '...', loadComponent: <const> } that uses it.
    let configuredPath = null;
    for (const r of pf.routes) {
        const c = r.content;
        // const X = () => import('./pages/<stem>/<stem>.page').then(m => m.XPage);
        const constRe = new RegExp(`const\\s+(\\w+)\\s*=\\s*\\(\\)\\s*=>\\s*import\\s*\\(['"][^'"]*${stem}\/${stem}\\.page['"]\\)`);
        const constMatch = constRe.exec(c);
        if (!constMatch)
            continue;
        const constName = constMatch[1];
        // { path: '...', loadComponent: constName }
        const pathRe = new RegExp(`path\\s*:\\s*['"]([^'"]+)['"]\\s*,\\s*loadComponent\\s*:\\s*${constName}`);
        const pathMatch = pathRe.exec(c);
        if (pathMatch) {
            configuredPath = pathMatch[1];
            break;
        }
    }
    const norm = (pth) => pth.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
    const metaSegs = norm(metaRoute);
    const cfgSegs = configuredPath ? norm(configuredPath) : [];
    if (configuredPath && cfgSegs.length > 0) {
        // The configured <module>.routes path is RELATIVE to the module (free slug);
        // pageMetadata.route is ABSOLUTE (/<layout>/<module>/<route>). Compare the
        // SUFFIX (last cfgSegs.length segments), param-tolerant: ':id' matches any literal.
        const suffix = metaSegs.slice(-cfgSegs.length);
        const diff = suffix.length !== cfgSegs.length
            || suffix.some((s, i) => cfgSegs[i] !== s && !cfgSegs[i].startsWith(':'));
        if (diff) {
            rep.fail(`pageMetadata.route '${metaRoute}' no termina en el path configurado '${configuredPath}'.`, pf.page?.rel);
        }
        else {
            rep.pass(`pageMetadata.route '${metaRoute}' coherente con path '${configuredPath}' (slug/params ok).`);
        }
    }
    else {
        rep.info('No se pudo extraer el path configurado para la página en las rutas del módulo.');
    }
}
process.exit(rep.failed ? 1 : 0);
