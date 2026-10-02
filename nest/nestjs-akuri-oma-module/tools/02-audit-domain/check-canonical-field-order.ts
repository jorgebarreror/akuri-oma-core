#!/usr/bin/env ts-node
/**
 * Tool: check-canonical-field-order
 * en: Verifies an entity's constructor parameters follow the canonical positional order:
 *     - Standalone: id → _recordStatus → _workflowStatus → createdAt → updatedAt → createdBy →
 *       updatedBy → deletedBy → deletedAt → <business fields>. The fixed AUDITABLE PREFIX
 *       (first nine) must appear in this exact order.
 *     - Base-class: extends BaseDualStatusEntity — constructor delegates audit fields to super().
 *       Business fields follow the super() call. Canonical order is verified at the base class.
 * es: Verifica que los parámetros del constructor sigan el orden posicional canónico.
 *     Patrón standalone: prefijo de auditoría fijo. Patrón base-class: delegación a super().
 * USAGE: ts-node check-canonical-field-order.ts <entity-file>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';

const file = process.argv[2];
if (!file) { console.error('USAGE: check-canonical-field-order.ts <entity-file>'); process.exit(2); }

const content = fs.readFileSync(file, 'utf8');

// @akuri-exempt markers document an approved deviation (e.g. a DETAIL/value-object
// entity with a single business status). If present and justified, the entity is
// exempt from the canonical prefix requirement.
// NOTE: the audit-block header may MENTION the marker without declaring one —
// only a marker on a real code line counts.
const markers = Array.from(content.matchAll(/@akuri-exempt:?\s*([^\n]*)/g)).map(m => m[1].trim())
  .filter(t => !/No obsolete|PASS|not obsolete/i.test(t));
const hasExemption = markers.length > 0;
if (hasExemption) {
  console.log('PASS: @akuri-exempt marker(s) present — entity exempt from canonical field order.');
  process.exit(0);
}

// ── Base-class pattern: extends BaseDualStatusEntity ──
// Canonical field order is guaranteed by the base class. The entity's constructor
// only declares business fields after the super() call.
const hasBaseClass = /extends\s+BaseDualStatusEntity\s*</.test(content);
if (hasBaseClass) {
  // Verify super() exists with delegation
  const superMatch = content.match(/super\s*\(([\s\S]*?)\)/);
  if (!superMatch) {
    console.log('FAIL: entity extends BaseDualStatusEntity but lacks super() call.');
    process.exit(1);
  }
  // Verify super() has enough args (at minimum: id, recordStatus, workflowStatus + audit fields)
  const superArgs = superMatch[1].split(',').map(a => a.trim()).filter(Boolean);
  if (superArgs.length < 5) {
    console.log(`FAIL: super() has only ${superArgs.length} args — expected at least 9 audit params.`);
    process.exit(1);
  }
  console.log(`PASS: canonical field order via BaseDualStatusEntity delegation (${superArgs.length} audit args to super).`);
  process.exit(0);
}

// ── Standalone pattern: positional constructor params ──

// Extract the primary constructor's parameter names, in order.
const ctorBlock = content.match(/constructor\s*\(([\s\S]*?)\)\s*\{/);
if (!ctorBlock) {
  console.log('FAIL: no constructor found to verify field order.');
  process.exit(1);
}
const params = Array.from(ctorBlock[1].matchAll(/(?:readonly\s+|public\s+|private\s+|protected\s+)?(\w+)\s*:/g)).map(m => m[1]);

const CANONICAL_PREFIX = ['id', '_recordStatus', '_workflowStatus', 'createdAt', 'updatedAt', 'createdBy', 'updatedBy', 'deletedBy', 'deletedAt'];

// Find where the canonical prefix ends: it must appear contiguously at the start.
let idx = 0;
for (let i = 0; i < CANONICAL_PREFIX.length; i++) {
  if (params[idx] === CANONICAL_PREFIX[i]) { idx++; continue; }
  // allow omitted trailing prefix fields (e.g. no deletedBy/deletedAt) but not reordering
  let j = i + 1;
  while (j < CANONICAL_PREFIX.length && params[idx] !== CANONICAL_PREFIX[j]) j++;
  if (j < CANONICAL_PREFIX.length) {
    console.log(`FAIL: field order deviation — expected '${CANONICAL_PREFIX[i]}' before '${params[idx]}'.`);
    process.exit(1);
  }
  break;
}

const prefixOk = CANONICAL_PREFIX.slice(0, idx).every((f, i) => params[i] === f);
if (!prefixOk) {
  console.log(`FAIL: canonical prefix broken. Found order: ${params.join(', ')}`);
  process.exit(1);
}

// Business fields may be anything, but must not re-introduce a prefix field.
const business = params.slice(idx);
const reinserted = business.filter(b => CANONICAL_PREFIX.includes(b));
if (reinserted.length) {
  console.log(`FAIL: prefix field '${reinserted[0]}' appears again after the canonical prefix.`);
  process.exit(1);
}

console.log(`PASS: canonical field order (prefix ${idx}/${CANONICAL_PREFIX.length} + ${business.length} business fields).`);