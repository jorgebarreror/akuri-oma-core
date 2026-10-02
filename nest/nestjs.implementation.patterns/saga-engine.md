---
file: saga-engine.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: SAGA_ENGINE
summary: Cross-module processes with several steps cannot commit atomically (no distributed
category: nestjs.implementation.patterns
---

# Saga Engine — Implementation Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Cross-module processes with several steps cannot commit atomically (no distributed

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

WRITE INFO: > Level L4 · Arena A3 · Governs `src/modules/engines/saga-engine/` ·
> Type: implementation · Base: Architecture P7 *Saga Orchestration* + Engine
> Standard (IM-08).

## Problem

Cross-module processes with several steps cannot commit atomically (no distributed
transaction). Without orchestration a failed later step leaves earlier steps done
with no way back — the system ends half-executed.

## When to use it

- A business process spans multiple modules/steps where each step MUST be
  compensable.
- The process is event-driven (each step reacts to a domain event) and delivered
  through the outbox (at-least-once).

## Solution / implementation in this stack

Real A3: `invesnetwork-backend/src/modules/engines/saga-engine/saga-engine.service.ts`

- **Saga definition**: ordered steps; each step reacts on an `eventType`
  (`reactsOn`) and **MUST declare a `compensate()`** — enforced at registration:
  `registerSaga()` throws if a step lacks compensation.
- **Instance lifecycle** (`SAGA_REPOSITORY`): created on the first step →
  `RUNNING` → `advance(completedStep, nextStep, context)` → `COMPLETED` (no next
  step) or `ROLLED_BACK` (on failure, with the original error message).
- **Driving**: `onEvent(eventType, event, eventId?)` runs every saga whose current
  step reacts to the event. Duplicate/late deliveries are **ignored** (idempotent):
  an instance that is not `RUNNING` or whose `currentStep != step.name` is skipped.
- **Failure**: `driveStep` catches the error and compensates the failed step **plus
  every completed step, in REVERSE order** (last completed first), reusing the
  persisted step context, then marks `ROLLED_BACK`.
- **Follow-ups**: a step may enqueue follow-up events (at-least-once) through the
  injected `SAGA_ENQUEUE_BRIDGE` — the outbox engine — using
  `enqueue(eventType, aggregateType, aggregateId, payload)`.
- **Pure + portable**: persistence via `SagaRepositoryPort`, delivery via the
  injected enqueue bridge; tests inject a no-op bridge
  (`NOOP_SAGA_ENQUEUE_BRIDGE`) — no outbox, no DB.
- **Aggregate resolution**: `aggregateId` from `event.aggregateId`, falling back to
  `offerId/processId/closingId/propertyId/id`.

## Out of scope / limits

- The saga is event-driven, not a blocking orchestrator: there is no "wait for step
  X" — steps react to events.
- Compensation failures are logged and the instance still goes `ROLLED_BACK` (the
  process is never retried automatically beyond the outbox's own retries).

## Deterministic gate and status

`check-saga.ts` (`00-audit/tools/05-audit-patterns/`) + engine specs.
**Status: ✅ implemented** — audit snapshot `audit-20260919-072015` PASS.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
