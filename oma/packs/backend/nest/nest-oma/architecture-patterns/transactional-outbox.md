---
file: transactional-outbox.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: TRANSACTIONAL_OUTBOX
summary: >-
  An operation often must do two things that cannot be atomic across systems:
category: nestjs-arcitecture-patterns
---

# Transactional Outbox — Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: An operation often must do two things that cannot be atomic across systems:

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: see the technology sections of this repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > Level L4 · Arena A3. Governs `src/modules/engines/outbox-engine/` and the DataConnect
> `outbox_events` table (`dataconnect/schema/outbox.gql`). Closes gaps **G3**, **G3b**.
> Source: `src/modules/00-patterns/transactional-outbox.md`.

## Problem (dual-write)

An operation often must do two things that cannot be atomic across systems:

1. Commit business data (DataConnect / Postgres).
2. Publish an event that causes an external or cross-module effect (FCM push, webhook,
   email/sms via the communications modules, cross-domain listeners).
WRITE INFO: If these are two separate steps — the DataConnect mutation, then `eventEmitter.emitAsync(...)` —
and the process dies between them, or a listener throws, the event is lost. In-process
`EventEmitter2` is **at-most-once**: no durability, no retry, no ordering guarantee.

## When to use it

- Any module that publishes events with side effects **that must not be lost** (external
  dispatch, cross-module state that must happen even if nobody is listening at that instant).
- Any dual-write between DataConnect (Postgres) and an external effect (push, webhook, email,
  sms).

## Solution / implementation in this stack (2026-09-17)

The event publication becomes a **database write in the same DataConnect transaction** as the
business data. A separate relay reads pending rows and dispatches them to the transport.

```
1. BEGIN DC transaction (mutation marked @transaction)
2.   write business row(s)
3.   insert outbox_events row (event_type, aggregate_id, payload JSON, status=PENDING)
4. COMMIT  →  both succeed or both fail
5. Relay (@Cron poller, like communication.email-delivery.service.ts) reads PENDING
6.   dispatches via OutboxPublisherPort adapters (push / webhook / email / in-process)
7.   marks PUBLISHED (or FAILED + attempts++, next_retry_at)
```

Key A3 artifacts:
- `dataconnect/schema/outbox.gql` — `outbox_events` table + `outbox_deliveries` dedupe table
  with unique `idempotencyKey = "<eventId>:<consumer>"` (at-most-once per consumer).
- `src/modules/engines/outbox-engine/` — `@Global()` module exporting `OUTBOX_REPOSITORY` +
  engine service; relay `@Cron`; `tryRecordDelivery()` skip logic; cleanup
  (`DeleteOutboxEvent` + `cleanup()` + `@Cron(EVERY_DAY_AT_3AM)`, 7-day retention).
- Atomic mutations using `@transaction` + `outboxEvent_insert`: `softDeleteWithOutboxEvent`
  (property connector), `upsertWithOutboxEvent` (financial connector).

Result: **at-least-once** delivery. An event is never lost; it may be published more than once
→ downstream consumers MUST be idempotent (dedupe on `event_id`).

## Out of scope / limits

- Not for best-effort UI/UX coordination (keep `EventEmitter2` for those).
- Not 2PC: no broker; Postgres already holds business data, so it also holds pending events.
- CDC (Debezium / change streams) rejected at current scale; revisit when volume grows.

## Deterministic gate and status

`src/modules/00-audit/tools/05-audit-patterns/check-outbox.ts` (PASS): outbox table declared,
dedupe table + unique key, `@Global` engine, `@Cron` relay, `tryRecordDelivery` + `consumer`
on publisher port, at least one atomic `@transaction`+`outboxEvent_insert` mutation, migrated
publishers, and cleanup wired. **Status: ✅ IMPLEMENTED.**

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
