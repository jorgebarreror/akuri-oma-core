#!/usr/bin/env ts-node
/**
 * Tool: check-page-wired-in-routes
 * en: STEP 03. Verifies a page is wired into the module routes file: the page
 *     stem appears as a lazy loadComponent (or loadChildren) import path.
 * es: STEP 03. Verifica que la página está cableada en las rutas del módulo.
 * USAGE: ts-node check-page-wired-in-routes.ts <page-folder> --routes=<routes-file> --page=<name>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';
import * as path from 'path';

const pageFolder = process.argv[2];
const routesFile = (process.argv.find(a => a.startsWith('--routes=')) || '').slice('--routes='.length);
const page = (process.argv.find(a => a.startsWith('--page=')) || '').slice('--page='.length);
if (!pageFolder || !routesFile || !page) {
  console.error('USAGE: check-page-wired-in-routes.ts <page-folder> --routes=<routes-file> --page=<name>');
  process.exit(2);
}

if (!fs.existsSync(routesFile)) {
  console.log(`FAIL: routes file not found: ${routesFile}`);
  process.exit(1);
}

const content = fs.readFileSync(routesFile, 'utf8');
const re = new RegExp(`['"]\\.\\/pages\\/${page}\\/${page}\\.page['"]`);
if (!re.test(content)) {
  console.log(`FAIL: page '<page>' is not lazy-wired in the module routes (import './pages/${page}/${page}.page').`);
  process.exit(1);
}
console.log(`PASS: page '<page>' is wired in the module routes (lazy loadComponent).`);