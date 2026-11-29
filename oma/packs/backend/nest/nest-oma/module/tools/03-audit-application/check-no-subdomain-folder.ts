#!/usr/bin/env ts-node
/**
 * Tool: check-no-subdomain-folder
 * en: Verifies there is no application/use-cases/<subdomain>/ legacy folder — the canonical name
 *     for non-CRUD grouping is operation/.
 * es: Verifica que no existe la carpeta legacy application/use-cases/<subdomain>/ — el nombre
 *     canónico para agrupar no-CRUD es operation/.
 * USAGE: ts-node check-no-subdomain-folder.ts <use-cases-root>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-no-subdomain-folder.ts <use-cases-root>'); process.exit(2); }

const allowed = new Set(['core', 'lifecycle', 'operation']);
const subdirs = fs.readdirSync(dir, { withFileTypes: true })
  .filter(e => e.isDirectory())
  .map(e => e.name)
  .filter(n => !allowed.has(n));

if (subdirs.length > 0) {
  console.log(`FAIL: legacy subdomain folder(s) found: ${subdirs.join(', ')} — rename to operation/.`);
  process.exit(1);
}
console.log('PASS: no legacy subdomain folder (canonical core/lifecycle/operation).');