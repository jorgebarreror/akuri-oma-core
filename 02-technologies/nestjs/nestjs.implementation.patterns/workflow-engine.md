---
file: workflow-engine.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: WORKFLOW_ENGINE
summary: Workflow transition logic (who may move from state A to B) is re-implemented per
category: nestjs.implementation.patterns
---

# Workflow Engine — Implementation Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Workflow transition logic (who may move from state A to B) is re-implemented per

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

WRITE INFO: > Level L4 · Arena A3 · Governs `src/modules/engines/workflow-engine/` ·
> Type: implementation · Base: Architecture P12 *Engine* + Engine Standard (IM-08).

## Problem

Workflow transition logic (who may move from state A to B) is re-implemented per
module. Each module diverges, guards drift, and the rules are scattered.

## When to use it

- A module has a **business workflow** (DRAFT → IN_PROGRESS → COMPLETED/CANCELLED)
  and wants one declarative transition rule enforced consistently.
- The engine is **stateless**: no DB, no transport — safe for any module.

## Solution / implementation in this stack

Real A3: `invesnetwork-backend/src/modules/engines/workflow-engine/`

```
workflow-config.interface.ts        # WorkflowConfig · WorkflowStateConfig (declarations)
workflow-engine.service.ts          # WorkflowEngineService (validate / transition)
domain/ports/workflow-engine.port.ts # WORKFLOW_ENGINE public contract (token)
workflow-engine.module.ts           # wiring (provides token + service)
```

- **Declarative**: the caller declares a `WorkflowConfig` — a typed transition map
  (`WorkflowStateConfig`). `WorkflowEngineService` **validates/executes** transitions
  against it. No re-implementation of transition logic in each module.
- **Consumed cross-module** via the `WORKFLOW_ENGINE` token (engine standard: the
  `@Global` module provides the token; consumers inject the port, not the service
  class).
- **Shared engine**: no REST surface, no persistence, no business entity — pure
  in-memory FSM helper.

## Out of scope / limits

- The **entity-level** dual-status transitions are the module's own domain
  (`dual-state.md`); this engine is the generic validator of a *declared* workflow,
  not the state storage.
- Mixing orchestration + domain entities in `main/orchestration/workflow` is a
  documented deviation (see that module's `05-warnings.md`).

## Deterministic gate and status

Verified via the engine specs + the module gate (`audit-oma.ts`). **Status:
✅ implemented** (`workflow-engine` FSM, `WORKFLOW_ENGINE` token in use).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
