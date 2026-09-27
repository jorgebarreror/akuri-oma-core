# Engine Standard — Implementation Pattern

> Level L4 · Arena A3 · Governs `src/modules/engines/<name>-engine/` ·
> Type: implementation · Base: Architecture P12 *Engine* (concept) in
> `../nestjs-arcitecture-patterns/engine.md` — this doc is the NestJS official mode.

## Problem

Platform-wide capabilities (idempotency, durable relay, saga coordination,
workflow execution) are needed by many modules. Without a single engine each module
re-implements the machinery, diverges, and couples domain modules to infrastructure.

## When to use it

- A capability that is **cross-cutting, domain-agnostic**, needed by multiple modules.
- A capability with a **pure state machine** and no business entity of its own.
- Convention precedent: `src/modules/engines/*-engine/`.

## Solution / implementation in this stack

```
engines/<name>-engine/
├── <name>-engine.module.ts          # @Global() wiring (token + service + adapters)
├── <name>-engine.service.ts         # engine logic — pure + portable, single-purpose
├── domain/
│   ├── <name>.types.ts              # anemic contracts (interfaces, no classes)
│   ├── <name>.repository.port.ts    # outbound persistence port + IoC token
│   └── ports/<name>-engine.port.ts  # public engine contract + token (<NAME>_ENGINE)
└── infrastructure/
    └── <name>.dc.repository.ts      # adapter (DataConnect / own table)
```

Rules (the engine official mode):
- The module is **`@Global()`**: any module injects the engine without re-importing
  the engine module; the engine module itself is imported once in the composition
  root (`app.module.ts`).
- The engine **owns its own table(s)** keyed by engine semantics (idempotency key,
  process/aggregate id, outbox event id) — never by user/business entity.
- The public API is re-exported through the **`.module.ts` file**
  (e.g. `export { Idempotent } from './idempotency.decorator'`) — the legal bridge
  for cross-module consumers (`cross-module-ports.md`), never internal infra paths.
- **Pure + portable**: persistence goes through the repository port; transport is
  an injected adapter (publisher list, enqueue bridge). Tests inject in-memory
  ports — no DB, no network.
- Engines are **not domain modules**: no business entities, no `core/` CRUD, no
  HTTP controllers for business resources.
- Every engine has its own `05-audit-patterns/check-<engine>.ts` gate and runs only
  when the backend implements the pattern.

## Out of scope / limits

- The FSM/algorithm of each engine is its own pattern doc
  (`idempotency-engine.md`, `outbox-engine.md`, `saga-engine.md`,
  `workflow-engine.md`).
- `workflow-engine` mixes orchestration + domain entities in some deployments — a
  documented deviation (see that module's `05-warnings.md`).

## Deterministic gate and status

Per-engine gates: `check-idempotency.ts`, `check-outbox.ts`, `check-saga.ts` (+
workflow specs) via `00-audit/tools/05-audit-patterns/`. **Status: ✅ implemented**
(`invesnetwork-backend/src/modules/engines/`).