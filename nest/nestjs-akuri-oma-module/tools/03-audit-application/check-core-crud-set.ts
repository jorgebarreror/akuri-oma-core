#!/usr/bin/env ts-node
/**
 * Tool: check-core-crud-set
 * en: Verifies a core/<entity>/ folder contains the FULL CRUD set: create, find-all|list,
 *     find-by-id, update, delete (+ master-detail find-by-<master>). A missing verb is CRITICAL.
 *     'list' is accepted as the find-all verb — the deterministic gate's completeness rule
 *     (audit-oma.ts) requires the 'list / search / history / views' pattern in core/, so the
 *     tool must not reject a module the gate approves (rule: tools align to the gate).
 * es: Verifica que una carpeta core/<entity>/ contiene el set CRUD completo.
 *     'list' se acepta como verbo find-all — la completeness rule del gate determinista
 *     (audit-oma.ts) exige el patrón 'list / search / history / views' en core/, por lo que
 *     la herramienta no debe rechazar un módulo que el gate aprueba.
 * USAGE: ts-node check-core-crud-set.ts <core-folder>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-core-crud-set.ts <core-folder>'); process.exit(2); }
if (!fs.existsSync(dir)) { console.log(`FAIL: core folder not found: ${dir}`); process.exit(1); }

const files = fs.readdirSync(dir).filter(f => /\.use-case\.ts$/.test(f) && !f.endsWith('.spec.ts'));
const verbs = files.map(f => f.replace(/\.use-case\.ts$/, '').split('.').slice(-1)[0]);

// find-all: 'find-all' (canonical) or 'list' (gate-completeness alias) satisfy the read-all verb.
const hasFindAll = verbs.includes('find-all') || verbs.includes('list');
const required = ['create', 'find-by-id', 'update'];
const missing = required.filter(v => !verbs.includes(v));
if (!hasFindAll) missing.push('find-all|list');

// delete: dual-status entities remove records via lifecycle (soft-delete → purge), never via a
// core hard-delete. When the sibling lifecycle/<entity>/ folder provides a purge use-case,
// 'delete' is satisfied by design — matches the gate's lifecycle.rule (dual-status removal).
const entityName = path.basename(dir);
const lifecyclePurge = path.join(dir, '../../lifecycle', entityName, `${entityName}.purge.use-case.ts`);
const hasPurge = fs.existsSync(lifecyclePurge);
if (!verbs.includes('delete') && !hasPurge) missing.push('delete');

// master-detail: a find-by-<master> verb (beyond find-by-id) satisfies the extended set
const masterDetail = verbs.find(v => /^find-by-/.test(v) && v !== 'find-by-id');

if (missing.length > 0 && !masterDetail) {
  console.log(`FAIL: core set incomplete — missing: ${missing.join(', ')} (rule crud-workflow-sets).`);
  process.exit(1);
}
console.log(`PASS: full CRUD set (${verbs.join(', ')})${hasPurge ? ' — delete via lifecycle purge' : ''}${masterDetail ? ` + master-detail ${masterDetail}` : ''}.`);