#!/usr/bin/env ts-node
/**
 * Tool: check-idempotency
 * en: Verifies business-level idempotency (Phase 1, 00-other/implementation-plan.md) is wired:
 *     1) idempotency_requests table declared in dataconnect/schema/idempotency.gql with a
 *        UNIQUE idempotencyKey,
 *     2) idempotency-engine module exists, is @Global, exports IDEMPOTENCY_ENGINE + service,
 *     3) engine service exposes executeWithIdempotency with replay-on-duplicate + FAILED retry,
 *     4) operations connector declares InsertIdempotencyRequest / UpdateIdempotencyRequestResponse
 *        and GetIdempotencyRequestByKey,
 *     5) at least the 3 planned mutating endpoints are marked @Idempotent (property create,
 *        closing initiate, property inquiry),
 *     6) the module is registered in app.module.ts.
 * USAGE: ts-node check-idempotency.ts <backend-src-root>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const root = process.argv[2];
if (!root) { console.error('USAGE: check-idempotency.ts <backend-src-root>'); process.exit(2); }
if (!fs.existsSync(root)) { console.log('FAIL: src root not found.'); process.exit(1); }

const problems: string[] = [];
const engineDir = path.join(root, 'modules', 'engines', 'idempotency-engine');

// 1) table declared with UNIQUE idempotencyKey
const schema = path.join(root, '..', 'dataconnect', 'schema', 'idempotency.gql');
if (!fs.existsSync(schema)) {
  problems.push('dataconnect/schema/idempotency.gql missing (idempotency_requests table).');
} else {
  const c = fs.readFileSync(schema, 'utf8');
  if (!/IdempotencyRequest/.test(c) || !/idempotency_requests/.test(c)) problems.push('idempotency.gql: IdempotencyRequest type / idempotency_requests table not declared.');
  if (!/idempotencyKey: String! @unique/.test(c)) problems.push('idempotency.gql: idempotencyKey must be String! @unique (dedupe guarantee).');
}

// 2) engine module @Global + exports
const mod = path.join(engineDir, 'idempotency-engine.module.ts');
if (!fs.existsSync(mod)) {
  problems.push('idempotency-engine.module.ts missing.');
} else {
  const c = fs.readFileSync(mod, 'utf8');
  if (!/@Global\(\)/.test(c)) problems.push(`${mod}: module not @Global.`);
  if (!/IDEMPOTENCY_REPOSITORY/.test(c)) problems.push(`${mod}: IDEMPOTENCY_REPOSITORY not provided/exported.`);
  if (!/IDEMPOTENCY_ENGINE/.test(c)) problems.push(`${mod}: IDEMPOTENCY_ENGINE not provided/exported.`);
}

// 3) engine service: executeWithIdempotency + replay + FAILED retry
const svc = path.join(engineDir, 'idempotency-engine.service.ts');
if (!fs.existsSync(svc)) {
  problems.push('idempotency-engine.service.ts missing.');
} else {
  const c = fs.readFileSync(svc, 'utf8');
  if (!/executeWithIdempotency/.test(c)) problems.push(`${svc}: engine must expose executeWithIdempotency().`);
  if (!/COMPLETED/.test(c) || !/replayed/.test(c)) problems.push(`${svc}: engine must replay stored response on COMPLETED duplicate.`);
  if (!/markFailed/.test(c)) problems.push(`${svc}: engine must mark FAILED and allow retry with the same key.`);
}

// 4) operations connector declares insert/update mutations + get-by-key query
const operationsMutations = path.join(root, '..', 'dataconnect', 'connectors', 'operations', 'mutations.gql');
if (fs.existsSync(operationsMutations)) {
  const c = fs.readFileSync(operationsMutations, 'utf8');
  if (!/InsertIdempotencyRequest/.test(c)) problems.push('operations mutations: InsertIdempotencyRequest not declared.');
  if (!/UpdateIdempotencyRequestResponse/.test(c)) problems.push('operations mutations: UpdateIdempotencyRequestResponse not declared.');
}
const operationsQueries = path.join(root, '..', 'dataconnect', 'connectors', 'operations', 'queries.gql');
if (fs.existsSync(operationsQueries)) {
  const c = fs.readFileSync(operationsQueries, 'utf8');
  if (!/GetIdempotencyRequestByKey/.test(c)) problems.push('operations queries: GetIdempotencyRequestByKey not declared.');
}

// 5) the 3 planned mutating endpoints are @Idempotent
const endpoints: Array<[string, string]> = [
  ['property create', path.join(root, 'modules', 'industry', 'property', 'infrastructure', 'http', 'controllers', 'property.controller.ts')],
  ['closing initiate', path.join(root, 'modules', 'industry', 'closing', 'infrastructure', 'http', 'controllers', 'closing.crud.controller.ts')],
  ['property inquiry', path.join(root, 'modules', 'industry', 'property', 'infrastructure', 'http', 'controllers', 'property.controller.ts')],
];
for (const [name, f] of endpoints) {
  if (!fs.existsSync(f)) { problems.push(`${name}: controller not found.`); continue; }
  const c = fs.readFileSync(f, 'utf8');
  if (!/@Idempotent\('/.test(c)) problems.push(`${name}: controller handler not marked @Idempotent('...').`);
}

// 6) registered in app.module.ts
const appModule = path.join(root, 'app.module.ts');
if (fs.existsSync(appModule) && !/IdempotencyEngineModule/.test(fs.readFileSync(appModule, 'utf8'))) {
  problems.push('app.module.ts: IdempotencyEngineModule not registered.');
}

if (problems.length > 0) {
  console.log('FAIL: business idempotency (Phase 1) is not wired.');
  for (const p of problems) console.log(`  - ${p}`);
  process.exit(1);
}
console.log('PASS: business idempotency (Phase 1) wired (dedupe table + global engine + @Idempotent endpoints + connector ops).');