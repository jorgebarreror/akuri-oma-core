#!/usr/bin/env ts-node
/**
 * Tool: check-routes-file
 * en: STEP 02. Verifies the module's routes file exists at the canonical path
 *     <moduleRoot>/<module-name>.routes.ts.
 * es: STEP 02. Verifica que existe el archivo de rutas canónico del módulo.
 * USAGE: ts-node check-routes-file.ts <module-root> --module=<name>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';
import * as path from 'path';

const moduleRoot = process.argv[2];
const moduleName = (process.argv.find(a => a.startsWith('--module=')) || '').slice('--module='.length);
if (!moduleRoot || !moduleName) { console.error('USAGE: check-routes-file.ts <module-root> --module=<name>'); process.exit(2); }

const routesFile = path.join(moduleRoot, `${moduleName}.routes.ts`);
if (!fs.existsSync(routesFile)) {
  console.log(`FAIL: module routes file missing: ${routesFile}`);
  process.exit(1);
}
console.log(`PASS: routes file present: ${routesFile}`);