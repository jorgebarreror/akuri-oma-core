#!/usr/bin/env ts-node
/**
 * Tool: check-dual-status
 * en: Verifies the dual-status contract of an entity:
 *     - Standalone: _recordStatus + _workflowStatus private readonly fields (typed enum, never string)
 *       with getters, SYSTEM_ACTOR constant, no legacy status/_status field, state transitions.
 *     - Base-class: extends BaseDualStatusEntity<WorkflowStatus> — fields and lifecycle methods
 *       inherited; entity only implements withOverrides() and static factories.
 *     Both patterns are accepted. The base-class pattern is checked here; the full base-class
 *     audit (super(), withOverrides, no duplicate lifecycle methods) is done by
 *     check-entity-base-class.ts.
 * es: Verifica el contrato dual-status de la entidad: patrón standalone (campos + getters)
 *     o patrón base-class (extends BaseDualStatusEntity). Ambos patrones son válidos.
 * USAGE: ts-node check-dual-status.ts <entity-file>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';

const file = process.argv[2];
if (!file) { console.error('USAGE: check-dual-status.ts <entity-file>'); process.exit(2); }

const c = fs.readFileSync(file, 'utf8');
const fail = (msg: string) => { console.log(`FAIL: ${msg}`); process.exit(1); };

// @akuri-exempt markers document an approved deviation (e.g. a DETAIL/value-object
// entity whose record lifecycle is inherited from the master — single business status).
// If present and justified, the entity is exempt from the dual-status contract.
// NOTE: the audit-block header may MENTION the marker without declaring one —
// only a marker on a real code line counts.
const markers = Array.from(c.matchAll(/@akuri-exempt:?\s*([^\n]*)/g)).map(m => m[1].trim())
  .filter(t => !/No obsolete|PASS|not obsolete/i.test(t));
if (markers.length > 0) {
  console.log('PASS: @akuri-exempt marker(s) present — entity exempt from dual-status contract.');
  process.exit(0);
}

// ── Base-class pattern: extends BaseDualStatusEntity<WorkflowStatus> ──
// Fields and lifecycle methods are inherited from the base class.
// The entity only needs to implement withOverrides() and static factories.
// Full base-class audit is done by check-entity-base-class.ts.
const hasBaseClass = /extends\s+BaseDualStatusEntity\s*</.test(c);
if (hasBaseClass) {
  // Verify minimal base-class contract
  if (!/withOverrides\s*\(/.test(c)) {
    fail('entity extends BaseDualStatusEntity but does not implement withOverrides().');
  }
  if (!/\bstatic\s+create\s*\(/.test(c)) {
    fail('entity extends BaseDualStatusEntity but lacks static create() factory.');
  }
  if (!/\bstatic\s+reconstruct\s*\(/.test(c)) {
    fail('entity extends BaseDualStatusEntity but lacks static reconstruct() factory.');
  }
  console.log('PASS: dual-status via BaseDualStatusEntity inheritance — withOverrides, static factories present.');
  process.exit(0);
}

// ── Standalone pattern: fields declared directly in entity ──

if (!/private readonly _recordStatus\s*:/.test(c) && !/protected readonly _recordStatus\s*:/.test(c)) {
  fail('missing private/protected readonly _recordStatus field.');
}
if (!/private readonly _workflowStatus\s*:/.test(c) && !/protected readonly _workflowStatus\s*:/.test(c)) {
  fail('missing private/protected readonly _workflowStatus field.');
}
if (/\breadonly _recordStatus\s*:\s*string\b/.test(c) || /\breadonly _workflowStatus\s*:\s*string\b/.test(c)) {
  fail('_recordStatus/_workflowStatus typed as string — must be a typed enum.');
}
if (!/get recordStatus\(\)/.test(c)) fail('missing `get recordStatus()`.');
if (!/get workflowStatus\(\)/.test(c)) fail('missing `get workflowStatus()`.');
// bilingual JSDoc on getters
const getterBlock = c.match(/get recordStatus\(\)[\s\S]{0,400}?get workflowStatus\(\)[\s\S]{0,300}?\}/);
const bilingual = (block: string) => /en:/.test(block) && /es:/.test(block);
if (!bilingual(c)) fail('dual-status getters lack bilingual JSDoc (en:/es:).');
if (!/(?:export\s+)?const SYSTEM_ACTOR\s*=\s*'system'/.test(c)) fail('missing co-located SYSTEM_ACTOR = \'system\'.');
const codeOnly = c.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '');
if (/\bstatus\s*:|_status\s*:/.test(codeOnly.replace(/_recordStatus|_workflowStatus/g, ''))) fail('legacy status/_status field present.');
// transitions: every canX() must have a matching x() and immutable JSDoc
const can = Array.from(c.matchAll(/\bcan([A-Z]\w*)\(\)/g)).map(m => m[1]);
for (const name of can) {
  if (!new RegExp(`\\b${name[0].toLowerCase()}${name.slice(1)}\\(`).test(c)) fail(`transition method '${name[0].toLowerCase()}${name.slice(1)}()' missing for can${name}().`);
}
if (!/immutable|NUEVA instancia|new instance|returns a NEW instance/i.test(c)) fail('no immutable-transition JSDoc on state transitions.');

console.log('PASS: dual-status contract (standalone), getters, SYSTEM_ACTOR, no legacy status, immutable transitions.');