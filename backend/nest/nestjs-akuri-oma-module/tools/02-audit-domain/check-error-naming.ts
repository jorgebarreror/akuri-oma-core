#!/usr/bin/env ts-node
/**
 * Tool: check-error-naming
 * en: Verifies an error class name follows the convention <Subject><Error>Error where Subject is
 *     the module name (PascalCase) OR any domain entity name (e.g. AdCampaign, Product, Price).
 *     A3-faithful: modules prefix errors with the module OR the aggregate they belong to.
 * es: Verifica que el nombre de la clase de error sigue la convención <Subject><Error>Error donde
 *     Subject es el módulo (PascalCase) o cualquier entidad de dominio. Fiel a A3.
 * USAGE: ts-node check-error-naming.ts <error-file> <module-name>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const file = process.argv[2];
const moduleName = process.argv[3];
if (!file || !moduleName) { console.error('USAGE: check-error-naming.ts <error-file> <module-name>'); process.exit(2); }

const c = fs.readFileSync(file, 'utf8');
const moduleStem = moduleName.replace(/^./, s => s.toUpperCase()); // "advertising" → "Advertising"

// valid subjects: the module stem + any domain entity class/interface declared in this module
const subjects = new Set<string>([moduleStem]);
const domainDir = path.resolve(path.dirname(file), '../entities');
if (fs.existsSync(domainDir)) {
  for (const f of fs.readdirSync(domainDir).filter(f => f.endsWith('.entity.ts'))) {
    const ec = fs.readFileSync(path.join(domainDir, f), 'utf8');
    for (const m of Array.from(ec.matchAll(/export\s+(?:abstract\s+)?class\s+(\w+)/g))) subjects.add(m[1]);
  }
}

const errorClasses = Array.from(c.matchAll(/export\s+class\s+(\w+Error)\b/g)).map(m => m[1]);
if (errorClasses.length === 0) { console.log('PASS: no error classes.'); process.exit(0); }

const bad = errorClasses.filter(n => !Array.from(subjects).some(s => n.startsWith(s)));
if (bad.length > 0) {
  console.log(`FAIL: error '${bad[0]}' does not follow <Subject><Error>Error — expected prefix in [${Array.from(subjects).join(', ')}].`);
  process.exit(1);
}
console.log(`PASS: ${errorClasses.length} error class(es) follow <Subject><Error>Error naming.`);