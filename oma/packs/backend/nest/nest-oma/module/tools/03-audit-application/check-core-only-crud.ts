#!/usr/bin/env ts-node
/**
 * Tool: check-core-only-crud
 * en: Verifies a core/<entity>/ folder contains ONLY CRUD verbs. A non-CRUD use case
 *     (query/operation) belongs in operation/ — CRITICAL.
 *     The allowed CRUD set aligns to the deterministic gate's completeness rule
 *     (audit-oma.ts): create, find-all|list|get, find-by-id|get-by-id, update, delete,
 *     find-by-* (master-detail), plus the read-all patterns 'list / search / history /
 *     views / favorites'. A tool must not reject a module the gate approves.
 * es: Verifica que una carpeta core/<entity>/ contiene SOLO verbos CRUD. El set CRUD
 *     permitido se alinea con la completeness rule del gate determinista (audit-oma.ts).
 * USAGE: ts-node check-core-only-crud.ts <core-folder>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-core-only-crud.ts <core-folder>'); process.exit(2); }

const CRUD = new Set([
  'create', 'update', 'delete',
  'find-all', 'find-by-id', 'list', 'get', 'get-by-id',
  'search', 'history', 'views', 'favorites',
]);
const files = fs.readdirSync(dir).filter(f => /\.use-case\.ts$/.test(f) && !f.endsWith('.spec.ts'));

const nonCrud: string[] = [];
for (const f of files) {
  const verb = f.replace(/\.use-case\.ts$/, '').split('.').slice(-1)[0];
  if (!CRUD.has(verb) && !/^find-by-/.test(verb)) nonCrud.push(f);
}
if (nonCrud.length > 0) {
  console.log(`FAIL: non-CRUD use case(s) in core/: ${nonCrud.join(', ')} — move to operation/ (rule crud-workflow-sets).`);
  process.exit(1);
}
console.log('PASS: core/ contains only CRUD verbs.');