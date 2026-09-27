---
file: 20-saga-engine.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: 20_SAGA_ENGINE
summary: A system that **coordinates multi-step business processes** that span multiple modules, with the ability to **automatically undo (compensate) completed steps
category: nestjs
scope: the nestjs specification
---

# Saga Engine (Cross-Module Process Coordination)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A system that **coordinates multi-step business processes** that span multiple modules, with the ability to **automatically undo (compensate) completed steps** if a later step fails. Think of it as a "undo chain" — if step 3 fails, steps 2 and 1 are automatically reversed.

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

A system that **coordinates multi-step business processes** that span multiple modules, with the ability to **automatically undo (compensate) completed steps** if a later step fails. Think of it as a "undo chain" — if step 3 fails, steps 2 and 1 are automatically reversed.

## What it does

- **Multi-Step Orchestration**: Execute a sequence of steps across different modules
- **Compensation**: If any step fails, all completed steps are undone in reverse order
- **Event-Driven**: Each step reacts to a domain event (not a blocking call)
- **Idempotent Execution**: Duplicate or late events are safely ignored
- **Run Logging**: Every saga execution is tracked with status and context

### Saga lifecycle

```
CREATED → RUNNING → COMPLETED (all steps done)
                   → ROLLED_BACK (failure + compensation)
```

### Example: Property purchase saga

1. **Step 1**: Reserve the property → emits `PROPERTY_RESERVED`
2. **Step 2**: Create payment intent → emits `PAYMENT_INTENT_CREATED`
3. **Step 3**: Send confirmation email → emits `CONFIRMATION_SENT`
4. **Step 4**: Update inventory → emits `INVENTORY_UPDATED`
WRITE INFO: If Step 3 (email) fails:
- Step 4 never runs
- Step 2 is compensated (payment intent cancelled)
- Step 1 is compensated (property reservation released)
- Saga status → `ROLLED_BACK`

## How it's implemented

1. **Saga definitions** declare ordered steps, each with a `reactsOn` event and a `compensate()` function
2. **`registerSaga()`** validates that every step has a compensation function
3. **`onEvent(eventType, event)`** drives sagas whose current step reacts to the event
4. **Saga instance lifecycle**: `CREATED → RUNNING → COMPLETED/ROLLED_BACK`
5. **Failure handling**: On error, the failed step + all completed steps are compensated in reverse order
6. **Follow-up events**: Steps can enqueue new events through the outbox engine (at-least-once delivery)

### How compensation works

1. Saga is at Step 3 (email), Steps 1-2 completed
2. Step 3 fails with an error
3. System compensates Step 2: `cancelPaymentIntent(context)`
4. System compensates Step 1: `releasePropertyReservation(context)`
5. Each compensation uses the context saved when the step originally ran
6. Saga status → `ROLLED_BACK`

## Why it matters

- **Data consistency**: Multi-module processes stay consistent even when steps fail
- **Automatic recovery**: Failed processes are cleaned up without manual intervention
- **Audit trail**: Every saga execution is logged with full context
- **Loose coupling**: Steps react to events, not direct function calls
- **Reliability**: Compensation ensures the system never ends up in a half-executed state

## Technical reasons

- Event-driven approach means steps don't block waiting for each other
- Compensation uses persisted context, so it works even after server restarts
- Idempotent execution prevents duplicate processing from late deliveries
- The outbox engine handles reliable event delivery between steps
- The engine is `@Global()` — any module can define and participate in sagas


## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
