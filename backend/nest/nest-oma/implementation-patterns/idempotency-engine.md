---
file: idempotency-engine.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: IDEMPOTENCY_ENGINE
summary: >-
  Mutations are re-sent: retries, double-clicks, network replays. Without dedupe the
category: nestjs.implementation.patterns
---

# Idempotency Engine — Implementation Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Mutations are re-sent: retries, double-clicks, network replays. Without dedupe the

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

WRITE INFO: > Level L4 · Arena A3 · Governs `src/modules/engines/idempotency-engine/` ·
> Type: implementation · Base: Architecture P6 *Business Idempotency Engine* + Engine
> Standard (IM-08).

## Problem

Mutations are re-sent: retries, double-clicks, network replays. Without dedupe the
same business effect happens twice (double charge, double deduction).

## When to use it

- On **every mutating endpoint** whose duplicate execution would corrupt state.
- Opt-in per handler and per request: no header → normal behavior.

## Solution / implementation in this stack

Real A3: `invesnetwork-backend/src/modules/engines/idempotency-engine/`

### 1. Decorator — mark the handler
```ts
export function Idempotent(entityType: string): MethodDecorator {
  return applyDecorators(
    SetMetadata(IDEMPOTENCY_METADATA, entityType),  // 'akuri:idempotency:entityType'
    UseInterceptors(IdempotencyInterceptor),
  );
}
```
Re-exported through the module file (`export { Idempotent } from './idempotency.decorator'`).

### 2. Interceptor — opt-in per request
Reads the optional `Idempotency-Key` header. No header → `next.handle()` as before.
With header → composes the dedupe key `{entityType}:{clientKey}` and runs the
handler through `IdempotencyEngineService.executeWithIdempotency(key, entityType, fn)`.
A duplicate **replays the stored result** instead of re-executing.

### 3. Engine service + repository
- Persistence through `IDEMPOTENCY_REPOSITORY` port → `DcIdempotencyRepository`
  (`infrastructure/idempotency.dc.repository.ts`), table `idempotency_requests`.
- `IdempotencyEngineModule` is `@Global()` and exports `IdempotencyEngineService`,
  `IDEMPOTENCY_ENGINE`, `IDEMPOTENCY_REPOSITORY`.

### Rules
- The key is namespaced by `entityType` so different entities never collide.
- The stored **result** (not just "done") is replayed on duplicates — the client
  gets the same response, not an error.
- The engine is domain-agnostic: it never knows what `entityType` means.
- Tests inject an in-memory repository (pure + portable).

## Out of scope / limits

- HTTP-level caching / `Idempotency-Key` as auth — not this engine.
- Exactly-once delivery of *events* is the outbox's concern, not this decorator.

## Deterministic gate and status

`check-idempotency.ts` (`00-audit/tools/05-audit-patterns/`) + engine specs.
**Status: ✅ implemented** — audit snapshot `docs/audits/audit-20260919-072015`
PASS.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
