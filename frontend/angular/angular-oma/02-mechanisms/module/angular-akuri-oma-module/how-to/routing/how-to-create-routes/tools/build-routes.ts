#!/usr/bin/env ts-node
/**
 * Builder: build-routes (local how-to-create-routes)
 * en: Deterministic builder. Writes the canonical module routes file
 *     <module>.routes.ts exporting <MOD>_ROUTES: Routes with a root redirect
 *     and one lazy loadComponent per page. Route paths may be FREE SLUGS
 *     (page can live at any route, with :id/:param segments) — the page
 *     segment is not forced to equal the folder name. Idempotent.
 * es: Builder determinista. Escribe el archivo de rutas del módulo. Los paths
 *     pueden ser slugs libres con segmentos :param; no se impone que el
 *     segmento de ruta sea igual al nombre de carpeta.
 * USAGE: ts-node build-routes.ts --module-dir <abs> --module <name>
 *        --pages <p1|route1,p2|route2,...> [--action create|audit|fix]
 *        route defaults to the page folder name. Example:
 *        --pages "home|home,dashboard|dashboard,crud|vehicles/:id"
 * EXIT:  0 = PASS (create/fix always pass; audit only if canonical), 1 = FAIL
 */
import * as path from 'path';
import { applyArtifact, arg, finish, kebabToPascal, kebabToUpperSnake, toolAction } from '../../../lib/tsgen';

const action = toolAction(process.argv.slice(2));
const moduleDir = arg(process.argv.slice(2), 'module-dir');
const moduleName = arg(process.argv.slice(2), 'module');
const pagesArg = arg(process.argv.slice(2), 'pages');

if (!moduleDir || !moduleName || !pagesArg) {
  console.error('USAGE: build-routes.ts --module-dir <abs> --module <name> --pages <p1|route1,...>');
  process.exit(1);
}

const pages = pagesArg.split(',').map(s => s.trim()).filter(Boolean)
  .map(entry => {
    const [folder, route] = entry.split('|');
    return { folder: folder.trim(), route: (route || folder).trim() };
  });
const upper = kebabToUpperSnake(moduleName);

const lines: string[] = [];
lines.push(`import { Routes } from '@angular/router';`);
lines.push(``);
const constNameOf = (folder: string) =>
  `${folder.replace(/-([a-z])/g, (_, c) => c.toUpperCase())}Page`;
const classOf = (folder: string) => kebabToPascal(folder);

for (const p of pages) {
  lines.push(`const ${constNameOf(p.folder)} = () => import('./pages/${p.folder}/${p.folder}.page').then(m => m.${classOf(p.folder)}Page);`);
}
lines.push(``);
lines.push(`export const ${upper}_ROUTES: Routes = [`);
lines.push(`  { path: '', redirectTo: '${pages[0].route}', pathMatch: 'full' },`);
for (const p of pages) {
  lines.push(`  { path: '${p.route}', loadComponent: ${constNameOf(p.folder)} },`);
}
lines.push(`];`);
lines.push(``);

const content = lines.join('\n');
const ok = applyArtifact(action, path.join(moduleDir, `${moduleName}.routes.ts`), content);
console.log('Verify with check-routes-export / check-routes-redirect / check-page-wired-in-routes.');
finish(ok);