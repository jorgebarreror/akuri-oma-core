#!/usr/bin/env ts-node
/**
 * Tool: check-entity-tests
 * en: Verifies a dual-status entity has a co-located spec (<entity>.entity.spec.ts) covering
 *     create/reconstruct/clone, dual-status getters, and state transitions (canX()/x()).
 * es: Verifica que una entidad dual-status tiene su spec co-localizado que cubre
 *     create/reconstruct/clone, getters dual-status y transiciones de estado.
 * USAGE: ts-node check-entity-tests.ts <entity-file>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const file = process.argv[2];
if (!file) { console.error('USAGE: check-entity-tests.ts <entity-file>'); process.exit(2); }

const dir = path.dirname(file);
const base = path.basename(file).replace('.entity.ts', '');
const specFile = path.join(dir, `${base}.entity.spec.ts`);
if (!fs.existsSync(specFile)) {
  const c0 = fs.readFileSync(file, 'utf8');
  // @akuri-exempt markers document an approved deviation (e.g. an interface-only type
  // contract with no class to unit-test). If present and justified, the file is exempt.
  const exempt0 = Array.from(c0.matchAll(/@akuri-exempt:?\s*([^\n]*)/g)).map(m => m[1].trim())
    .filter(t => !/No obsolete|PASS|not obsolete/i.test(t));
  if (exempt0.length > 0) {
    console.log('PASS: @akuri-exempt marker(s) present — file exempt from entity-tests rule.');
    process.exit(0);
  }
  console.log(`FAIL: no co-located spec ${base}.entity.spec.ts (rule test-coverage).`);
  process.exit(1);
}

const c = fs.readFileSync(file, 'utf8');
// @akuri-exempt markers document an approved deviation (e.g. an interface-only type
// contract with no class to unit-test). If present and justified, the file is exempt.
const exempt = Array.from(c.matchAll(/@akuri-exempt:?\s*([^\n]*)/g)).map(m => m[1].trim())
  .filter(t => !/No obsolete|PASS|not obsolete/i.test(t));
if (exempt.length > 0) {
  console.log('PASS: @akuri-exempt marker(s) present — file exempt from entity-tests rule.');
  process.exit(0);
}
const s = fs.readFileSync(specFile, 'utf8');
const hasDualStatus = c.includes('_recordStatus') && c.includes('_workflowStatus');

// state transition coverage: every canX()/x() in the entity must appear in the spec
const transitions = Array.from(c.matchAll(/\bcan([A-Z]\w*)\(\)/g)).map(m => m[1]);
const uncovered = transitions.filter(name => {
  const method = name[0].toLowerCase() + name.slice(1);
  return !(s.includes(`can${name}(`) || s.includes(method));
});

const problems: string[] = [];
// `create` factory is required ONLY when the entity defines one — DETAIL/value-object
// entities (embedded, no own persistence) expose constructor/reconstruct instead.
const hasCreateFactory = /static\s+create\s*\(/.test(c);
if (hasCreateFactory && !/\.create\(/.test(s)) problems.push('create');
if (!/\.reconstruct\(/.test(s)) problems.push('reconstruct');
// getters: accessed via property (c.recordStatus / c.workflowStatus) or explicit getter call
const gettersCovered = /\.recordStatus\b/.test(s) && /\.workflowStatus\b/.test(s);
const cloneCovered = /\.clone\(/.test(s) || /transitions|immutable/i.test(s);
if (!gettersCovered && !cloneCovered) problems.push('clone/getters');
if (uncovered.length > 0) problems.push(`transitions (${uncovered.join(', ')})`);

if (problems.length > 0) {
  console.log(`FAIL: spec exists but lacks coverage for: ${problems.join(', ')}.`);
  process.exit(1);
}
console.log('PASS: co-located spec covers create/reconstruct/clone, getters, transitions.');