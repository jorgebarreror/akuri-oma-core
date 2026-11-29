#!/usr/bin/env ts-node
/**
 * Tool: check-event-constants
 * en: Verifies the module's events are emitted/consumed via shared DOMAIN_EVENTS constants —
 *     no magic event strings in the module's domain events.
 * es: Verifica que los eventos del módulo se emiten/consumen vía constantes DOMAIN_EVENTS
 *     compartidas — sin magic strings en los eventos de dominio.
 * USAGE: ts-node check-event-constants.ts <event-file>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';

const file = process.argv[2];
if (!file) { console.error('USAGE: check-event-constants.ts <event-file>'); process.exit(2); }

const c = fs.readFileSync(file, 'utf8');
// Event names in string form = magic strings. A constant reference (DOMAIN_EVENTS.X) is fine.
const magic = Array.from(c.matchAll(/['"]([a-z][a-z0-9.\-]*(?:deleted|archived|restored|suspended|purged|created|updated|activated|completed|cancelled))['"]/gi))
  .map(m => m[1]);

if (magic.length > 0) {
  console.log(`FAIL: magic event string(s) ${magic.join(', ')} — use shared DOMAIN_EVENTS constants (rule domain-events).`);
  process.exit(1);
}
console.log('PASS: no magic event strings.');