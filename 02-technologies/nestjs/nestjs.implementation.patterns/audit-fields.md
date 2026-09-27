# Audit Fields (Golden Rule) — Implementation Pattern

> Level L4 · Arena A3 · Governs every persisted record in this stack ·
> Type: implementation · Base: A2 `rules/audit-fields` (invesnetwork).

## Problem

Without mandatory audit fields every record silently loses its own history: who
created it, who last touched it, when it was soft-deleted and by whom. Auditing,
reconciliation and legal/compliance traces become impossible to rebuild.

## When to use it

- **Every table/model** persisted by a module (SQLite via Prisma, Data Connect,
  Firestore) carries the audit block.
- It is a **golden rule** (invesnetwork A2 `rules/audit-fields`, now 12 rules): no
  exception without a justified, documented `05-warnings.md` entry.

## Solution / implementation in this stack

Every persisted record carries, **alongside `recordStatus` + `workflowStatus`**,
the audit block:

| Field | Meaning |
|-------|---------|
| `createdAt` / `updatedAt` | when the record was born / last changed |
| `createdBy` / `updatedBy` | who created / last modified it (firebaseUid) |
| `deletedAt` / `deletedBy` | when / by whom it was soft-deleted (`null` while active) |

Implementation notes:
- Declared **once in the Prisma schema** model (SSOT), e.g.
  `invesback/prisma/schema.prisma` — entities map to it; the domain entity keeps only
  `createdAt`/`updatedAt` where needed (see `dual-state.md`).
- The lifecycle use-cases (`soft-delete`, `archive`, `restore`, `suspend`, `purge`)
  are the only writers of `deletedAt`/`deletedBy`.
- The repository fills `createdBy`/`updatedBy` from the authenticated context
  (core-services/iam), never from client input.

## Out of scope / limits

- Does not define the audit *log* (immutable event trail) — that is the Audit trail
  concern / Transactional Outbox, not the record's own fields.
- Field naming follows the storage adapter's convention (camelCase → snake_case).

## Deterministic gate and status

Verified at persistence level by the module/instance gate
(`deterministic/check.py <artifact>`, exit 0 PASS) and by schema review in the module
audit. **Status: ✅ in use** (A2 `rules/audit-fields`; every `invesback` Prisma model).