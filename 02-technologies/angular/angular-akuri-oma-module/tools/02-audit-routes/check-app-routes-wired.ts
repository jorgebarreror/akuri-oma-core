#!/usr/bin/env ts-node
/**
 * Tool: check-app-routes-wired
 * en: STEP 02. Verifies the module is lazy-loaded from app.routes.ts via
 *     loadChildren: `path: '<module>'`, `loadChildren: () => import(...)`.
 * es: STEP 02. Verifica que el módulo se carga perezosamente desde app.routes.ts
 *     mediante loadChildren.
 * USAGE: ts-node check-app-routes-wired.ts <app-routes-file> --module=<name>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';

const file = process.argv[2];
const moduleName = (process.argv.find(a => a.startsWith('--module=')) || '').slice('--module='.length);
if (!file || !moduleName) { console.error('USAGE: check-app-routes-wired.ts <app-routes-file> --module=<name>'); process.exit(2); }
if (!fs.existsSync(file)) {
  console.log(`FAIL: app.routes.ts not found: ${file}`);
  process.exit(1);
}

const content = fs.readFileSync(file, 'utf8');
const re = new RegExp(`path:\\s*['"]${moduleName}['"][\\s\\S]*?loadChildren:\\s*\\(\\)\\s*=>\\s*import\\(['"][^'"]*${moduleName}\\.routes['"]\\)`);
const anyLoad = /loadChildren:\s*\(\).*=>.*import\(/.test(content);

if (!anyLoad) {
  console.log('FAIL: no loadChildren lazy import in app.routes.ts.');
  process.exit(1);
}
if (!re.test(content)) {
  console.log(`FAIL: module '${moduleName}' is not lazy-loaded (path + loadChildren) from app.routes.ts.`);
  process.exit(1);
}
console.log(`PASS: module '${moduleName}' is lazy-loaded via loadChildren.`);