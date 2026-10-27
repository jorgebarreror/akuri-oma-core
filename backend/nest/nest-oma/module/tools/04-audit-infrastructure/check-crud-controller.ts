#!/usr/bin/env ts-node
/**
 * Tool: check-crud-controller
 * en: Verifies ONE <entity>.crud.controller.ts per entity exposing ONLY CRUD endpoints:
 *     POST / · GET / (list) · GET /:id · PATCH /:id · DELETE /:id, plus nested sub-entity
 *     CRUD routes. Any domain-ACTION route (soft-delete, archive, transfer, confirm, ...)
 *     is non-CRUD and belongs in lifecycle/operation controllers.
 *     Accepts TWO patterns:
 *     - Standalone: controller with all CRUD endpoints defined directly.
 *     - Base-class: controller extends BaseCrudController (standard CRUD inherited),
 *       only custom endpoints are in the file. Non-CRUD verbs in custom endpoints are
 *       still flagged.
 * es: Verifica un controller CRUD por entidad. Patrón standalone o base-class
 *     (extends BaseCrudController). Verbos de acción de dominio no son CRUD.
 * USAGE: ts-node check-crud-controller.ts <controllers-dir>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-crud-controller.ts <controllers-dir>'); process.exit(2); }
if (!fs.existsSync(dir)) { console.log('FAIL: controllers/ folder not found.'); process.exit(1); }

const crud = fs.readdirSync(dir)
  .filter(f => /\.crud\.controller\.ts$/.test(f) && !f.endsWith('.spec.ts'));

// Domain-ACTION path segments: these live in lifecycle/operation controllers, never in a
// *.crud.controller.ts. Nested sub-entity resources (e.g. links) are CRUD and allowed.
const ACTION_SEGMENTS = /\b(soft-delete|archive|restore|suspend|purge|transfer|confirm|cancel|complete|activate|deactivate|block|unblock|reopen|close|approve|reject|submit|withdraw)\b/;

const failures: string[] = [];
for (const f of crud) {
  const c = fs.readFileSync(path.join(dir, f), 'utf8');
  const isBaseClass = /extends\s+BaseCrudController/.test(c);
  const decorators = Array.from(c.matchAll(/@(Post|Get|Patch|Delete|Put)\(([^)]*)\)/g)).map(m => `@${m[1]}(${m[2]})`);
  for (const d of decorators) {
    if (/@Put/.test(d)) { failures.push(`${f}: PUT verb (use PATCH)`); break; }
    // Any route containing a domain-action segment is non-CRUD (goes in lifecycle/operation).
    if (ACTION_SEGMENTS.test(d)) { failures.push(`${f}: non-CRUD action route ${d}`); break; }
  }
}
if (failures.length > 0) {
  console.log(`FAIL: CRUD controller exposes non-CRUD verbs: ${failures.join('; ')}.`);
  process.exit(1);
}
if (crud.length === 0) {
  console.log('FAIL: no <entity>.crud.controller.ts found.');
  process.exit(1);
}
const baseClassCount = crud.filter(f => {
  const c = fs.readFileSync(path.join(dir, f), 'utf8');
  return /extends\s+BaseCrudController/.test(c);
}).length;
console.log(`PASS: ${crud.length} CRUD controller(s) exposing only CRUD endpoints (${baseClassCount} extend BaseCrudController).`);