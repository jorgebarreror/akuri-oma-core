#!/usr/bin/env ts-node
/**
 * Tool: check-layout-embedding
 * en: STEP 05. Verifies the module routes are embedded under a LAYOUT in
 *     app.routes.ts: the route that lazy-loads the module declares a
 *     `component: <Layout>` alongside its loadChildren. A page always renders
 *     inside a layout.
 * es: STEP 05. Verifica que las rutas del módulo van embebidas bajo un LAYOUT
 *     en app.routes.ts: la ruta que carga el módulo declara `component:` junto
 *     a su loadChildren.
 * USAGE: ts-node check-layout-embedding.ts <app-routes-file> --module=<name>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';

const file = process.argv[2];
const moduleName = (process.argv.find(a => a.startsWith('--module=')) || '').slice('--module='.length);
if (!file || !moduleName) { console.error('USAGE: check-layout-embedding.ts <app-routes-file> --module=<name>'); process.exit(2); }
if (!fs.existsSync(file)) {
  console.log(`FAIL: app.routes.ts not found: ${file}`);
  process.exit(1);
}

const content = fs.readFileSync(file, 'utf8');
const re = new RegExp(`path:\\s*['"][^'"]*['"][\\s\\S]{0,600}component:\\s*\\w+[\\s\\S]{0,400}loadChildren:\\s*\\(\\)\\s*=>\\s*import\\(['"][^'"]*${moduleName}\\.routes['"]\\)`);
const reAny = new RegExp(`loadChildren:\\s*\\(\\)\\s*=>\\s*import\\(['"][^'"]*${moduleName}\\.routes['"]\\)`);

if (!reAny.test(content)) {
  console.log(`FAIL: module '${moduleName}' is not lazy-loaded from app.routes.ts.`);
  process.exit(1);
}
if (!re.test(content)) {
  console.log(`FAIL: module '${moduleName}' route does not declare a layout 'component:' wrapping the loadChildren.`);
  process.exit(1);
}
console.log(`PASS: module '${moduleName}' is embedded under a layout in app.routes.ts.`);