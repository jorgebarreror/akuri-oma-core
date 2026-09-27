# Outbox Engine — Implementation Pattern

> Level L4 · Arena A3 · Governs `src/modules/engines/outbox-engine/` ·
> Type: implementation · Base: Architecture P2 *Transactional Outbox* + Engine
> Standard (IM-08).

## Problem

Business effects and their notifications/events must not diverge. Writing an event
in a second transaction after the main commit can lose it; sending before commit
emits events that never happened. The outbox makes event publication
**transactional with the state change** and delivers **at-least-once**.

## When to use it

- Any module that publishes domain events as a side effect of a mutation.
- Any cross-module choreography (consumer listeners via `@OnEvent`).
- The saga engine's event delivery uses this engine as its transport.

## Solution / implementation in this stack

Real A3: `invesnetwork-backend/src/modules/engines/outbox-engine/`

- **`enqueue(...)`** persists a `PENDING` outbox event **in the same transaction**
  as the domain mutation (single table/transaction with the business write).
- **`relay()`** claims due events and dispatches them through registered
  `OutboxPublisherPort` adapters:
  - success → `PUBLISHED`;
  - failure → `FAILED` with **exponential backoff** (`MAX_ATTEMPTS = 5`,
    `BASE_RETRY_SECONDS = 60`);
- **Cleanup**: events stay `PUBLISHED` for `PUBLISHED_RETENTION_DAYS = 7`, then are
  deleted.
- **EventEmitter bridge**: `EventEmitterOutboxPublisher` re-emits relayed events
  onto the EventEmitter2 bus so existing `@OnEvent` listeners keep working.
- `OutboxRelayScheduler` drives `relay()` on a schedule.
- `OutboxEngineModule` is `@Global()`; transports are registered at composition time
  (`register(...)` or injected multi-provider) — the engine never hard-codes a
  transport.

### Wiring caution (real A3 note)
`EventEmitterModule.forRoot()` and `ScheduleModule.forRoot()` are ALREADY global via
`TaskModule`; re-importing `forRoot()` would create a SECOND EventEmitter2 /
SchedulerRegistry and the bridge would re-emit into a different bus than the
`@OnEvent` listeners listen on.

## Out of scope / limits

- Does not define WHAT events mean (domain modeling) nor saga coordination
  (`saga-engine.md`).
- At-least-once means consumers must tolerate duplicates (idempotent listeners).

## Deterministic gate and status

`check-outbox.ts` (`00-audit/tools/05-audit-patterns/`) + `outbox-engine.service.spec.ts`.
**Status: ✅ implemented** — audit snapshot `audit-20260919-072015` PASS.