#!/usr/bin/env ts-node
/**
 * Tool: check-obsolete-exempt
 * en: Verifies the entity has no obsolete @akuri-exempt marker. A marker is obsolete when it
 *     claims an exemption the code no longer needs (e.g. "multi-entity file" on a single-class file).
 *     A marker whose justification still holds (barrel, symbol export) is NOT obsolete.
 * es: Verifica que la entidad no tenga marcadores @akuri-exempt obsoletos (que contradicen el
 *     código real). Un marcador válido (barrel, export de símbolo) no es obsoleto.
 * USAGE: ts-node check-obsolete-exempt.ts <entity-file>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';

const file = process.argv[2];
if (!file) { console.error('USAGE: check-obsolete-exempt.ts <entity-file>'); process.exit(2); }

const c = fs.readFileSync(file, 'utf8');
const markers = Array.from(c.matchAll(/@akuri-exempt:?\s*([^\n]*)/g)).map(m => m[1].trim());
if (markers.length === 0) {
  console.log('PASS: no @akuri-exempt markers.');
  process.exit(0);
}

// A marker is obsolete ONLY when the code contradicts the claimed exemption. An
// interface-only marker is obsolete only if the file now declares a real exported
// class (the claim "interface-only" then no longer holds). The word "class" inside
// the marker's own justification text ("no class, no lifecycle status") must NOT
// count as a class declaration.
const declaresClass = /export\s+(?:abstract\s+)?class\s+(\w+)/.test(c);
const obsoleteReasons: string[] = [];
for (const marker of markers) {
  const low = marker.toLowerCase();
  if (/multi|several|multiple|many class|more than one/i.test(low)) obsoleteReasons.push(`"${marker}"`);
  // interface-only marker is obsolete only if a real class now exists
  if (/interface-only|interface only/i.test(low) && declaresClass) obsoleteReasons.push(`"${marker}"`);
  if (/obsolete|unused|dead/i.test(low)) obsoleteReasons.push(`"${marker}"`);
}

if (obsoleteReasons.length > 0) {
  console.log(`FAIL: obsolete @akuri-exempt marker(s): ${obsoleteReasons.join(', ')}.`);
  process.exit(1);
}
console.log(`PASS: ${markers.length} @akuri-exempt marker(s) present and justified.`);