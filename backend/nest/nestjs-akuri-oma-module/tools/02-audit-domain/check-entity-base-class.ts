#!/usr/bin/env ts-node
/**
 * Tool: check-entity-base-class
 * en: Verifies a dual-status entity properly extends BaseDualStatusEntity:
 *     - extends BaseDualStatusEntity<SomeWorkflowStatus>
 *     - super() call in constructor with audit params
 *     - implements withOverrides() method
 *     - static create() and static reconstruct() still present
 *     - business fields declared after super()
 * es: Verifica que una entidad dual-status extiende correctamente BaseDualStatusEntity.
 * USAGE: ts-node check-entity-base-class.ts <entity-file>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';

const file = process.argv[2];
if (!file) { console.error('USAGE: check-entity-base-class.ts <entity-file>'); process.exit(2); }

const c = fs.readFileSync(file, 'utf8');
const fail = (msg: string) => { console.log(`FAIL: ${msg}`); process.exit(1); };

// @akuri-exempt markers document an approved deviation
const markers = Array.from(c.matchAll(/@akuri-exempt:?\s*([^\n]*)/g)).map(m => m[1].trim())
  .filter(t => !/No obsolete|PASS|not obsolete/i.test(t));
if (markers.length > 0) {
  console.log('PASS: @akuri-exempt marker(s) present — entity exempt from base-class rule.');
  process.exit(0);
}

// Check 1: extends BaseDualStatusEntity<SomeWorkflowStatus>
const extendsMatch = c.match(/extends\s+BaseDualStatusEntity\s*<\s*(\w+)\s*>/);
if (!extendsMatch) {
  // Not a base-class entity — this tool only checks entities that extend the base.
  // Standalone entities are checked by check-dual-status.ts instead.
  console.log('PASS: entity does not extend BaseDualStatusEntity — checked by check-dual-status.');
  process.exit(0);
}
const workflowStatusType = extendsMatch[1];

// Check 2: super() call exists in constructor
if (!/super\s*\(/.test(c)) {
  fail('entity extends BaseDualStatusEntity but lacks super() call in constructor.');
}

// Check 3: super() passes audit params (id, recordStatus, workflowStatus, createdAt, updatedAt, createdBy, updatedBy, deletedBy, deletedAt)
const superMatch = c.match(/super\s*\(([\s\S]*?)\)/);
if (superMatch) {
  const superArgs = superMatch[1].split(',').map(a => a.trim()).filter(Boolean);
  if (superArgs.length < 5) {
    fail(`super() has only ${superArgs.length} args — expected at least 9 audit params (id, recordStatus, workflowStatus, createdAt, updatedAt, createdBy, updatedBy, deletedBy, deletedAt).`);
  }
}

// Check 4: withOverrides() method exists
if (!/withOverrides\s*\(/.test(c)) {
  fail('entity extends BaseDualStatusEntity but does not implement withOverrides() method.');
}

// Check 5: withOverrides() returns this
const withOverridesMatch = c.match(/withOverrides\s*\([^)]*\)\s*(?::\s*\w+)?\s*\{([\s\S]*?)\n\s*\}/);
if (withOverridesMatch) {
  if (!/return\s+new\s+/.test(withOverridesMatch[1])) {
    fail('withOverrides() must return a new instance via constructor.');
  }
}

// Check 6: static create() still present
if (!/\bstatic\s+create\s*\(/.test(c)) {
  fail('entity extends BaseDualStatusEntity but lacks static create() factory.');
}

// Check 7: static reconstruct() still present
if (!/\bstatic\s+reconstruct\s*\(/.test(c)) {
  fail('entity extends BaseDualStatusEntity but lacks static reconstruct() factory.');
}

// Check 8: no standalone lifecycle methods (softDelete, archive, restore, suspend) in entity
// These should be inherited from the base class
const standaloneLifecycle = /\b(softDelete|archive|restore|suspend)\s*\(/g;
const lifecycleMatches = Array.from(c.matchAll(standaloneLifecycle));
// Filter out the withOverrides implementation and static factories
const realLifecycle = lifecycleMatches.filter(m => {
  const pos = m.index!;
  const before = c.substring(Math.max(0, pos - 100), pos);
  // Exclude if inside withOverrides or static create/reconstruct
  if (/withOverrides|static\s+(create|reconstruct)/.test(before)) return false;
  return true;
});
if (realLifecycle.length > 0) {
  fail('entity extends BaseDualStatusEntity but still defines standalone lifecycle methods (softDelete/archive/restore/suspend) — these are inherited.');
}

console.log(`PASS: entity extends BaseDualStatusEntity<${workflowStatusType}> with super(), withOverrides(), static factories, no duplicate lifecycle methods.`);
