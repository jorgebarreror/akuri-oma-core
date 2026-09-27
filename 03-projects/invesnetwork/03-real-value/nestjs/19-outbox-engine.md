---
file: 19-outbox-engine.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: 19_OUTBOX_ENGINE
summary: A system that ensures **domain events are published exactly once** and **only after the business transaction commits**. It solves the fundamental problem: "I
category: nestjs
scope: the nestjs specification
---

# Outbox Engine (Transactional Event Publication)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A system that ensures **domain events are published exactly once** and **only after the business transaction commits**. It solves the fundamental problem: "I updated the database, but the event notification failed — now other systems are out of sync."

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

WRITE INFO: ## What it is

A system that ensures **domain events are published exactly once** and **only after the business transaction commits**. It solves the fundamental problem: "I updated the database, but the event notification failed — now other systems are out of sync."

## What it does

- **Transactional Enqueue**: Events are saved in the same database transaction as the business change
- **Reliable Delivery**: A background relay process picks up pending events and delivers them
- **At-Least-Once Guarantee**: Events are retried with exponential backoff on failure
- **Event Cleanup**: Published events are retained for 7 days, then deleted
- **EventEmitter Bridge**: Relayed events are re-emitted on the in-process event bus for existing listeners

### Event lifecycle

```
PENDING → PUBLISHED (success)
PENDING → FAILED → PENDING (retry) → PUBLISHED (eventual success)
```

## How it's implemented

1. **`enqueue(...)`** is called inside a business transaction — the event is stored in the `outbox_events` table in the same transaction as the business write
2. **OutboxRelayScheduler** runs on a schedule, calling `relay()` periodically
3. **`relay()`** claims due events and dispatches them through registered `OutboxPublisherPort` adapters
4. On success: event status → `PUBLISHED`
5. On failure: event status → `FAILED`, retry scheduled with exponential backoff (base: 60 seconds, max 5 attempts)
6. **EventEmitterOutboxPublisher** bridges relayed events to the in-process EventEmitter2 bus
7. **Cleanup**: Events stay `PUBLISHED` for 7 days, then are garbage collected

### Why it's needed

Without the outbox pattern, you face two dangerous scenarios:

**Scenario A — Send event before commit:**
1. Send "property created" event
2. Database transaction fails
3. Other systems think the property exists, but it doesn't

**Scenario B — Send event after commit (separate transaction):**
1. Database transaction commits successfully
2. Send event... but the server crashes before the event is sent
3. Other systems never learn about the property

**Outbox solves both:** The event is stored in the same transaction as the business write. If the transaction fails, no event is stored. If the server crashes, the event is still in the database and will be delivered on restart.

## Why it matters

- **Data consistency**: Business state and event publication are always in sync
- **Reliability**: Events survive server crashes and network failures
- **Loose coupling**: Modules communicate through events without direct imports
- **Auditability**: The outbox log provides a complete record of all published events
- **Scalability**: The relay process can be scaled independently

## Technical reasons

- Single-transaction enqueue eliminates the dual-write problem
- Exponential backoff prevents overwhelming failed downstream systems
- The EventEmitter bridge means existing `@OnEvent` listeners work without changes
- The `@Global` module makes the engine available everywhere without re-importing
- 7-day retention balances debugging needs with storage costs

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
