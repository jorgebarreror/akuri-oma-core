# Idempotency Engine — Implementation Pattern

> Level L4 · Arena A3 · Governs `src/modules/engines/idempotency-engine/` ·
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