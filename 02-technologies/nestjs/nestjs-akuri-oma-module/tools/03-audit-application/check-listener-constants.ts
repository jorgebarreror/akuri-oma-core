#!/usr/bin/env ts-node
/**
 * Tool: check-listener-constants
 * en: Verifies a listener's @OnEvent() uses shared DOMAIN_EVENTS constants — no magic strings.
 * es: Verifica que el @OnEvent() de un listener usa constantes DOMAIN_EVENTS compartidas.
 * USAGE: ts-node check-listener-constants.ts <listener-file>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';

const file = process.argv[2];
if (!file) { console.error('USAGE: check-listener-constants.ts <listener-file>'); process.exit(2); }

const c = fs.readFileSync(file, 'utf8');
// @OnEvent('<literal>') with a literal string = magic string (unless DOMAIN_EVENTS is referenced)
const literalEvents = Array.from(c.matchAll(/@OnEvent\(\s*['"]([^'"]+)['"]/g)).map(m => m[1]);
if (literalEvents.length > 0) {
  console.log(`FAIL: listener uses magic event string(s): ${literalEvents.join(', ')} — use shared DOMAIN_EVENTS constants (rule domain-events).`);
  process.exit(1);
}
if (/@OnEvent/.test(c) && !/DOMAIN_EVENTS/.test(c)) {
  console.log('FAIL: @OnEvent() does not reference shared DOMAIN_EVENTS constants.');
  process.exit(1);
}
console.log('PASS: @OnEvent() uses shared DOMAIN_EVENTS constants.');