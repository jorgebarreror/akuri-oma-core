#!/usr/bin/env ts-node
/**
 * Tool: check-no-loose-domain-files
 * en: Verifies no loose .ts files in the domain/ root — every file must live under a canonical
 *     subfolder and/or carry a canonical domain suffix.
 * es: Verifica que no hay .ts sueltos en la raíz de domain/ — todo archivo debe vivir bajo una
 *     subcarpeta canónica y/o tener sufijo de dominio canónico.
 * USAGE: ts-node check-no-loose-domain-files.ts <domain-dir>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const domainDir = process.argv[2];
if (!domainDir) { console.error('USAGE: check-no-loose-domain-files.ts <domain-dir>'); process.exit(2); }

const CANONICAL_SUFFIX = /\.(entity|port|enum|errors|events|input|output|types)\.ts$|^index\.ts$/;

const loose = fs.readdirSync(domainDir, { withFileTypes: true })
  .filter(e => e.isFile() && e.name.endsWith('.ts') && !CANONICAL_SUFFIX.test(e.name))
  .map(e => e.name);

if (loose.length > 0) {
  console.log(`FAIL: loose file(s) in the domain/ root: ${loose.join(', ')} — every file needs a canonical suffix.`);
  process.exit(1);
}
console.log('PASS: no loose .ts in the domain/ root — all files have canonical suffixes.');