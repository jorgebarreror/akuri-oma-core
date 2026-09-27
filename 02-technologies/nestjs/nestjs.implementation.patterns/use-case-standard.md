# Use-Case Standard (core / lifecycle / operation) — Implementation Pattern

> Level L4 · Arena A3 · Governs `src/modules/*/application/use-cases/` ·
> Type: implementation · Base: Hexagonal (P1) — application layer.

## Problem

Without a canonical use-case layout, every developer invents a different split:
business logic leaks into controllers, CRUD verbs are mixed with workflow, and
one-off "actions" appear at the use-cases root. The module becomes unpredictable.

## When to use it

- **Every business module** with use-cases uses this layout.
- It is the ONLY sanctioned layout for `application/use-cases/`: the three
  folders `core/`, `lifecycle/`, `operation/`.

## Solution / implementation in this stack

```
application/use-cases/
├── core/        # CRUD set per principal entity: create · find-all (paginated) · find-by-id ·
│                #   update · delete · (soft-delete lives in lifecycle, NOT here)
├── lifecycle/   # structural lifecycle per entity: soft-delete · archive · restore · suspend ·
│                #   purge  (+ workflow transitions where the entity has a business process)
└── operation/   # business-specific use cases, GROUPED BY SUBDOMAIN (never loose)
```

Real A3 references:
- `invesback/src/modules/business-operation/delivery-notes/application/use-cases/{core,lifecycle}/`
- `invesback/src/modules/business-domains/inventory-stock/application/use-cases/{core,lifecycle}/`
  (`core/stock_in`, `core/stock_out_deduct`, `core/stock_adjust`, `core/stock_transfer`, …)

Rules:
- **core** = pure CRUD. A non-CRUD use case in `core/` is a violation; it belongs in
  `operation/` (`check-core-only-crud`).
- **lifecycle** = the RecordStatus transitions mapped 1:1 to use cases + the
  workflow transitions of the entity (`check-lifecycle-set`).
- **operation** = business actions; grouped by subdomain (one folder per
  subdomain), never a loose file in the use-cases root (`check-operation-folder`,
  `check-no-loose-use-cases`).
- Every use case is a **single-purpose class** with one `execute(...)` entry point,
  injected against **ports** (tokens), never against repositories/controllers.
- Every use case has a **co-located spec** (`.use-case.spec.ts`) — law of proximity
  (behavior-gate). In `invesback` specs live next to their use case, e.g.
  `application/use-cases/core/stock_in/stock_in.use-case.spec.ts`.
- Every list/find-all use case returns the pagination envelope
  (`{items,total,page,limit,totalPages}` — see `pagination.md`).
- No stub use cases (a scaffold "ping" is not a use case).
- Errors are module domain errors (`DomainError` subclasses), not raw exceptions.

## Out of scope / limits

- Does not decide how the use case is exposed (HTTP controller policies: see
  `controller-policies.md`).
- A module with no business actions may have an empty or absent `operation/`.

## Deterministic gate and status

`check-core-crud-set`, `check-core-only-crud`, `check-lifecycle-set`,
`check-operation-folder`, `check-no-loose-use-cases`, `check-no-stub-use-cases`,
`check-use-cases-paginated`, `check-use-case-spec` via the module audit
orchestrator. **Status: ✅ in use** (all `invesback` business modules).