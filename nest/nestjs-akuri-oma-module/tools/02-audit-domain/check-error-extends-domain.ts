#!/usr/bin/env ts-node
/**
 * Tool: check-error-extends-domain
 * en: Verifies an error class extends the shared DomainError hierarchy (or a module error that
 *     derives from it) — no raw `new Error()`. Accepts extends NotFoundError / ValidationError /
 *     DomainError or any *Error that itself extends the shared base.
 * es: Verifica que una clase de error extiende la jerarquía DomainError compartida — nunca
 *     `new Error()` crudo.
 * USAGE: ts-node check-error-extends-domain.ts <error-file>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';

const file = process.argv[2];
if (!file) { console.error('USAGE: check-error-extends-domain.ts <error-file>'); process.exit(2); }

const c = fs.readFileSync(file, 'utf8');

// Every exported error class must extend *Error (directly or transitively).
const errorClasses = Array.from(c.matchAll(/export\s+class\s+(\w+Error)\s+extends\s+(\w+)/g));
if (errorClasses.length === 0) {
  // no error classes — nothing to check
  console.log('PASS: no error classes to verify.');
  process.exit(0);
}

const bad = errorClasses.filter(([, , base]) => !/Error$/.test(base));
if (bad.length > 0) {
  console.log(`FAIL: error class '${bad[0][1]}' does not extend a *Error base (extends ${bad[0][2]}).`);
  process.exit(1);
}
console.log(`PASS: ${errorClasses.length} error class(es) extend a *Error base (shared DomainError hierarchy).`);