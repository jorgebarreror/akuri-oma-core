# Hexagonal / Port-Adapter (Clean Architecture) — Pattern

> Level L4 · Arena A3. Base of ALL modules in `src/modules/`. Governs the `domain/`,
> `application/`, `infrastructure/` structure.

## Problem

The business domain must not depend on the framework (NestJS), the persistence (Firebase Data
Connect / Postgres) nor the transports (HTTP, WebSocket, FCM). If the domain imports
infrastructure, changing the DB or the framework pollutes the business rules and breaks tests.

## When to use it

- **Every L4 business module** uses this pattern by default.
- A module can combine Hexagonal with other catalog patterns (outbox, realtime, read models…)
  — see the module's `02-strategies.md → Architecture Patterns`.

## Solution / implementation in this stack

```
src/modules/<layer>/<domain>/
├── domain/            # Entities, enums, errors, contracts (inputs/outputs/ports-repository)
│   └── contracts/ports-repository/<entity>.repository.port.ts   # outbound ports (SSOT)
├── application/       # use-cases (core/ CRUD · lifecycle/ · operation/ or subdomain/actions)
└── infrastructure/    # http/controllers+dtos · repositories/adapters · realtime/ · (frameworks)
```

A3 rules (verified by `00-audit/tools/02..04-audit-*`):
- `domain/` does not import NestJS nor infrastructure (`check-no-framework-in-domain.ts`).
- Repository ports declared as canonical symbol+file in
  `domain/contracts/ports-repository/` (`check-repository-port.ts`).
- Adapters live in `infrastructure/repositories/` or `infrastructure/adapters/`
  (`check-repository-adapters.ts`), never in `domain/`.
- Every use-case has a co-located spec (`check-use-case-spec.ts`).
- `infrastructure/` declares no entities of its own (`check-zero-entities-infra.ts`).

## Out of scope / limits

- Does not decide the persistence pattern to use (that is decided by the other patterns).
- Does not forbid dependency injection: injection happens on **ports**, not concrete classes.

## Deterministic gate and status

Verified by the `02-audit-domain`, `03-audit-application`, `04-audit-infrastructure` suites
(all `check-*.ts` cited above) via `tools/audit-pipeline/audit-oma.ts`. **Status: active —
base of the 50+ modules in the repository.**