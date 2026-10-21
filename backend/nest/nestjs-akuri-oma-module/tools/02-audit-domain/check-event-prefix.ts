#!/usr/bin/env ts-node
/**
 * Tool: check-event-prefix
 * en: Verifies an event class is prefixed with the module name OR its aggregate entity
 *     (e.g. Advertising, AdCampaign). A3-faithful: modules prefix events with the module
 *     or the aggregate they belong to.
 * es: Verifica que una clase de evento está prefijada con el nombre del módulo o de su
 *     entidad agregada (p.ej. Advertising, AdCampaign). Fiel a A3.
 * USAGE: ts-node check-event-prefix.ts <event-file> <module-name>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const file = process.argv[2];
const moduleName = process.argv[3];
if (!file || !moduleName) { console.error('USAGE: check-event-prefix.ts <event-file> <module-name>'); process.exit(2); }

const c = fs.readFileSync(file, 'utf8');
const moduleStem = moduleName.replace(/^./, s => s.toUpperCase()); // "advertising" → "Advertising"

const subjects = new Set<string>([moduleStem]);
const entitiesDir = path.resolve(path.dirname(file), '../entities');
if (fs.existsSync(entitiesDir)) {
  for (const f of fs.readdirSync(entitiesDir).filter(f => f.endsWith('.entity.ts'))) {
    const ec = fs.readFileSync(path.join(entitiesDir, f), 'utf8');
    for (const m of Array.from(ec.matchAll(/export\s+(?:abstract\s+)?class\s+(\w+)/g))) subjects.add(m[1]);
  }
}

const eventClasses = Array.from(c.matchAll(/export\s+class\s+(\w+Event)\b/g)).map(m => m[1]);
if (eventClasses.length === 0) { console.log('PASS: no event classes.'); process.exit(0); }

const bad = eventClasses.filter(n => !Array.from(subjects).some(s => n.startsWith(s)));
if (bad.length > 0) {
  console.log(`FAIL: event '${bad[0]}' lacks a module/aggregate prefix — expected [${Array.from(subjects).join(', ')}].`);
  process.exit(1);
}
console.log(`PASS: ${eventClasses.length} event class(es) prefixed with module/aggregate.`);