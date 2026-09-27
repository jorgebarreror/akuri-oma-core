---
file: saga.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: SAGA
summary: A cross-module business process (offer → contract → closing) spans several modules. If a step
category: nestjs-arcitecture-patterns
---

# Saga Orchestration — Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A cross-module business process (offer → contract → closing) spans several modules. If a step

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

WRITE INFO: > Level L4 · Arena A3. Governs `src/modules/engines/saga-engine/` and the `closing-saga`
> definition in `src/modules/industry/closing/`. Phase 4 of `00-other/implementation-plan.md`.

## Problem

A cross-module business process (offer → contract → closing) spans several modules. If a step
fails after earlier steps succeeded, the system must roll back the already-done effects —
without distributed transactions.

## When to use it

- Cross-module processes with external or irreversible steps.
- Domain processes where individual compensations are known (reverse-order rollback).
- InvesNetwork examples: the closing saga (`offer.signed → closing.initiated →
  closing.completed`).

## Solution / implementation in this stack (2026-09-18)

- Global `SagaEngineModule` (`src/modules/engines/saga-engine/`) drives the `closing-saga`.
- The saga runs **over the outbox transport** (P2) so each step's event is durable.
- **Every step declares a compensation handler**; on failure, compensations run in reverse
  order → `ROLLED_BACK`.
- Process state in the `process_instances` table.

```
offer.signed ──> closing.initiated ──> closing.completed
        └────────fails───────────> compensate step2 → compensate step1 → ROLLED_BACK
```

## Out of scope / limits

- Not a replacement for the Workflow Engine (P12/workflow): saga is for cross-module
  compensation; workflow orchestrates intra-module state machines.
- Compensation handlers are per-step and MUST be declared for every step — a step without
  compensation is a defect.

## Deterministic gate and status

`check-saga.ts` (PASS): a process/saga definition exists (`closing-saga`) in
`src/modules/industry/closing/`; EVERY step declares a compensation handler; engine module
exists; smoke test vs SQL Connect emulator validated the full cycle. **Status: ✅ IMPLEMENTED.**

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
