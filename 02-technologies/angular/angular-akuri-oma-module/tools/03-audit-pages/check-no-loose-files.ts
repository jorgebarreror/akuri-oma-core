#!/usr/bin/env ts-node
/**
 * Tool: check-no-loose-files
 * en: STEP 03. Verifies the pages/ root contains only folders — one folder per
 *     page. No loose .ts/.html/.scss files at the pages/ root.
 * es: STEP 03. Verifica que la raíz de pages/ contiene solo carpetas de página.
 * USAGE: ts-node check-no-loose-files.ts <pages-root>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-no-loose-files.ts <pages-root>'); process.exit(2); }
if (!fs.existsSync(dir)) {
  console.log(`FAIL: pages/ root does not exist: ${dir}`);
  process.exit(1);
}

const loose = fs.readdirSync(dir, { withFileTypes: true })
  .filter(e => !e.isDirectory())
  .map(e => e.name);

if (loose.length > 0) {
  console.log(`FAIL: loose file(s) in pages/ root: ${loose.join(', ')}. Pages live in folders.`);
  process.exit(1);
}
console.log('PASS: pages/ root contains only page folders.');