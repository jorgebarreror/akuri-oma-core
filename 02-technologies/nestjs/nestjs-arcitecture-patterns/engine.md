---
file: engine.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: ENGINE
summary: Some capabilities are platform-wide (idempotency, durable event relay, saga orchestration,
category: nestjs-arcitecture-patterns
---

# Engine (global platform `@Global`) — Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Some capabilities are platform-wide (idempotency, durable event relay, saga orchestration,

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

WRITE INFO: > Level L4 · Arena A3. Governs `src/modules/engines/` — one folder per cross-cutting engine:
> `idempotency-engine`, `outbox-engine`, `saga-engine`, `workflow-engine`.

## Problem

Some capabilities are platform-wide (idempotency, durable event relay, saga orchestration,
workflow execution). Every domain module needing them would otherwise duplicate the machinery
and diverge.

## When to use it

- A capability that is **cross-cutting**, domain-agnostic, and needed by multiple modules.
- A capability with a **pure state machine** (FSM) and no business entity of its own.
- Convention precedent: `src/modules/engines/*-engine/` — `@Global()`, exports the repository +
  engine service, pure FSM.

## Solution / implementation in this stack

```
src/modules/engines/
├── idempotency-engine/   @Global · idempotency_requests dedupe    (gate check-idempotency)
├── outbox-engine/        @Global · outbox_events relay + cleanup   (gate check-outbox)
├── saga-engine/          @Global · process_instances + compensation(gate check-saga)
└── workflow-engine/      @Global · pure FSM workflow config        (see note below)
```

Each engine:
- is declared `@Global()` so any module can inject it without re-importing the engine module;
- owns **its own table(s)** in DataConnect, keyed by idempotency/process keys — not by user;
- exposes an **engine service** used by modules (decorators, scheduler/hooks, or driver
  methods);
- is verified by its own `05-audit-patterns/check-<engine>.ts` gate.

## Out of scope / limits

- Engines are **not domain modules**: they declare no business entities, no `core/` CRUD, no
  HTTP controllers for business resources.
- `workflow-engine` is domain-agnostic in `engines/`, but `main/orchestration/workflow` mixes
  orchestration **and** domain entities — a documented deviation (see that module's
  `05-warnings.md`).

## Deterministic gate and status

Per-engine gates: `check-idempotency.ts`, `check-outbox.ts`, `check-saga.ts` (all PASS).
`workflow-engine` is verified via its own specs + the module gate. **Status: ✅ IMPLEMENTED.**

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
