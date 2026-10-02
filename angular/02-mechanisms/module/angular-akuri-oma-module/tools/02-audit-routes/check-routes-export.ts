#!/usr/bin/env ts-node
/**
 * Tool: check-routes-export
 * en: STEP 02. Verifies the routes file exports the canonical constant
 *     `export const <MOD>_ROUTES: Routes`. Deterministic. The module routes
 *     file is the entry point loaded via loadChildren from app.routes.ts.
 * es: STEP 02. Verifica que el archivo de rutas exporta la constante canónica
 *     `<MOD>_ROUTES: Routes`.
 * USAGE: ts-node check-routes-export.ts <routes-file> --module=<name>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';

const file = process.argv[2];
const moduleName = (process.argv.find(a => a.startsWith('--module=')) || '').slice('--module='.length);
if (!file || !moduleName) { console.error('USAGE: check-routes-export.ts <routes-file> --module=<name>'); process.exit(2); }

const upper = moduleName.replace(/-/g, '_').toUpperCase();
const constName = `${upper}_ROUTES`;
const content = fs.readFileSync(file, 'utf8');

const re = new RegExp(`export\\s+const\\s+${constName}\\s*:\\s*Routes`);
if (!re.test(content)) {
  console.log(`FAIL: routes file must export 'export const ${constName}: Routes'.`);
  process.exit(1);
}
console.log(`PASS: exports ${constName}: Routes.`);