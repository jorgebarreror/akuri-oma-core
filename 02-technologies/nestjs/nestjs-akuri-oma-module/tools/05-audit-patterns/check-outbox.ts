#!/usr/bin/env ts-node
/**
 * Tool: check-outbox
 * en: Verifies the transactional outbox (transactional-outbox.md Phase 4) is wired:
 *     1) outbox_events table declared in dataconnect/schema/outbox.gql,
 *     2) outbox-engine module exists, is @Global, exports OUTBOX_REPOSITORY + engine service,
 *     3) relay scheduler uses @Cron,
 *     4) at least one publisher migrated (stripe webhook, property delete) calls enqueue(),
 *     5) EventEmitterOutboxPublisher bridges relay → EventEmitter2 (no broken listeners).
 * USAGE: ts-node check-outbox.ts <backend-src-root>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const root = process.argv[2];
if (!root) { console.error('USAGE: check-outbox.ts <backend-src-root>'); process.exit(2); }
if (!fs.existsSync(root)) { console.log('FAIL: src root not found.'); process.exit(1); }

const problems: string[] = [];
const engineDir = path.join(root, 'modules', 'engines', 'outbox-engine');

// 1) table declared
const schema = path.join(root, '..', 'dataconnect', 'schema', 'outbox.gql');
if (!fs.existsSync(schema)) {
  problems.push('dataconnect/schema/outbox.gql missing (outbox_events table).');
} else {
  const c = fs.readFileSync(schema, 'utf8');
  if (!/OutboxEvent/.test(c) || !/outbox_events/.test(c)) problems.push('outbox.gql: OutboxEvent type / outbox_events table not declared.');
}

// 2) engine module @Global + exports
const mod = path.join(engineDir, 'outbox-engine.module.ts');
if (!fs.existsSync(mod)) {
  problems.push('outbox-engine.module.ts missing.');
} else {
  const c = fs.readFileSync(mod, 'utf8');
  if (!/@Global\(\)/.test(c)) problems.push(`${mod}: module not @Global.`);
  if (!/OUTBOX_REPOSITORY/.test(c)) problems.push(`${mod}: OUTBOX_REPOSITORY not provided/exported.`);
}

// 3) relay @Cron
const relay = path.join(engineDir, 'infrastructure', 'outbox-relay.scheduler.ts');
if (!fs.existsSync(relay)) {
  problems.push('outbox-relay.scheduler.ts missing.');
} else {
  const c = fs.readFileSync(relay, 'utf8');
  if (!/@Cron/.test(c)) problems.push(`${relay}: relay has no @Cron poll.`);
}

// 4) publishers migrated → enqueue() OR atomic G3b repo methods
const stripe = path.join(root, 'modules', 'business', 'payments', 'application', 'use-cases', 'operation', 'webhook', 'payments.handle-payment-webhook.use-case.ts');
const property = path.join(root, 'modules', 'industry', 'property', 'application', 'use-cases', 'core', 'property', 'property.delete.use-case.ts');
let anyPublisherMigrated = false;
for (const f of [stripe, property]) {
  if (fs.existsSync(f)) {
    const c = fs.readFileSync(f, 'utf8');
    if (/outboxEngine\.enqueue|upsertWithOutboxEvent|softDeleteWithOutboxEvent/.test(c)) anyPublisherMigrated = true;
  }
}
if (!anyPublisherMigrated) problems.push('no publisher migrated: stripe webhook / property delete must call enqueue() or an atomic G3b method.');

// 5) bridge adapter
const bridge = path.join(engineDir, 'infrastructure', 'outbox.event-emitter.publisher.ts');
if (!fs.existsSync(bridge)) {
  problems.push('outbox.event-emitter.publisher.ts (EventEmitter2 bridge) missing.');
} else {
  const c = fs.readFileSync(bridge, 'utf8');
  if (!/emitAsync/.test(c)) problems.push(`${bridge}: bridge must re-emit via EventEmitter2.emitAsync.`);
}

// 6) G3b — at least ONE atomic @transaction combines business write + outbox insert
const propertyMutations = path.join(root, '..', 'dataconnect', 'connectors', 'property', 'mutations.gql');
const financialMutations = path.join(root, '..', 'dataconnect', 'connectors', 'financial', 'mutations.gql');
let atomicTransactionFound = false;
for (const f of [propertyMutations, financialMutations]) {
  if (fs.existsSync(f)) {
    const c = fs.readFileSync(f, 'utf8');
    if (/@transaction/.test(c) && /outboxEvent_insert/.test(c)) atomicTransactionFound = true;
  }
}
if (!atomicTransactionFound) {
  problems.push('G3b: no Data Connect mutation combines @transaction + outboxEvent_insert (business write + outbox must commit together).');
}

// 6b) publishers must go through the atomic repo methods (not separate enqueue)
const stripeUC = path.join(root, 'modules', 'business', 'payments', 'application', 'use-cases', 'operation', 'webhook', 'payments.handle-payment-webhook.use-case.ts');
const propertyUC = path.join(root, 'modules', 'industry', 'property', 'application', 'use-cases', 'core', 'property', 'property.delete.use-case.ts');
if (fs.existsSync(stripeUC) && !/upsertWithOutboxEvent/.test(fs.readFileSync(stripeUC, 'utf8'))) {
  problems.push('stripe webhook: must use transactionRepo.upsertWithOutboxEvent (atomic G3b), not separate enqueue().');
}
if (fs.existsSync(propertyUC) && !/softDeleteWithOutboxEvent/.test(fs.readFileSync(propertyUC, 'utf8'))) {
  problems.push('property delete: must use repository.softDeleteWithOutboxEvent (atomic G3b), not separate enqueue().');
}

// 7) Idempotent consumers — outbox_deliveries table + tryRecordDelivery in relay + consumer name
const outboxSchema = path.join(root, '..', 'dataconnect', 'schema', 'outbox.gql');
if (fs.existsSync(outboxSchema)) {
  const c = fs.readFileSync(outboxSchema, 'utf8');
  if (!/OutboxDelivery/.test(c) || !/outbox_deliveries/.test(c) || !/idempotencyKey/.test(c)) {
    problems.push('outbox.gql: OutboxDelivery table (outbox_deliveries, idempotencyKey) not declared.');
  }
}
const engineSvc = path.join(engineDir, 'outbox-engine.service.ts');
if (fs.existsSync(engineSvc)) {
  const c = fs.readFileSync(engineSvc, 'utf8');
  if (!/tryRecordDelivery/.test(c)) problems.push(`${engineSvc}: relay must call tryRecordDelivery (idempotent consumers).`);
}
const publisherTypes = path.join(engineDir, 'domain', 'outbox.types.ts');
if (fs.existsSync(publisherTypes) && !/readonly consumer: string/.test(fs.readFileSync(publisherTypes, 'utf8'))) {
  problems.push('outbox.types.ts: OutboxPublisherPort must expose readonly consumer name for dedupe.');
}

// 8) Cleanup — published events must be archived/deleted to prevent unbounded growth
const operationsMutations = path.join(root, '..', 'dataconnect', 'connectors', 'operations', 'mutations.gql');
if (fs.existsSync(operationsMutations)) {
  const c = fs.readFileSync(operationsMutations, 'utf8');
  if (!/DeleteOutboxEvent/.test(c)) problems.push('operations mutations: DeleteOutboxEvent (cleanup) not declared.');
}
if (fs.existsSync(engineSvc) && !/cleanup\(/.test(fs.readFileSync(engineSvc, 'utf8'))) {
  problems.push(`${engineSvc}: engine must expose cleanup() (retention delete).`);
}
const relayScheduler = path.join(engineDir, 'infrastructure', 'outbox-relay.scheduler.ts');
if (fs.existsSync(relayScheduler) && !/cleanup\(/.test(fs.readFileSync(relayScheduler, 'utf8'))) {
  problems.push(`${relayScheduler}: scheduler must run cleanup() (e.g. daily @Cron).`);
}

if (problems.length > 0) {
  console.log('FAIL: transactional outbox (Phase 4) is not wired.');
  for (const p of problems) console.log(`  - ${p}`);
  process.exit(1);
}
console.log('PASS: transactional outbox (Phase 4) wired (table + engine + relay + migrated publishers + bridge).');