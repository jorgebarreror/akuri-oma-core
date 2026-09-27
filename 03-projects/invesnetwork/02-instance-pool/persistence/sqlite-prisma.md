---
file: sqlite-prisma.md
doc-type: INSTANCE
level: L4
area: A2
position: 1
title: SQLITE_PRISMA
summary: the SQLite file database persisted through the Prisma ORM, the SANDBOX persistence
layer: persistence
technology: sqlite-prisma
instance: the SQLite file database persisted through the Prisma ORM, the SANDBOX persistence
repo-location: invesnetwork-monorepo/invesback/prisma/ (schema.prisma, migrations/,
path: dev.db
entry-point: invesback/prisma/schema.prisma (datasource provider = "sqlite",
status: declared
ruleset: [invesnetwork-angular-page]
---

# Instance Pool — SQLite + Prisma (persistence, invesback sandbox)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: 1. **instance** — the SQLite file database persisted through the Prisma ORM, the SANDBOX persistence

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

WRITE INFO: > File: 02-instance-pool/persistence/sqlite-prisma.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4

## Fields

1. **instance** — the SQLite file database persisted through the Prisma ORM, the SANDBOX persistence
   of the `invesback` cluster (`persistence.sqlite-prisma` in the L3 stack). A real, runnable
   relational store for the ports/adapters pattern with NO external DB server. Mirrors the sandbox
   principal entities as Prisma models.

2. **repo-location** — `invesnetwork-monorepo/invesback/prisma/` (`schema.prisma`, `migrations/`,
   `dev.db`); `DATABASE_URL` in `invesback/.env`.

3. **entry-point** — `invesback/prisma/schema.prisma` (datasource `provider = "sqlite"`,
   `url = env("DATABASE_URL")`, default `file:./dev.db`); runtime via the generated `@prisma/client`.

4. **naming** — schema datasource provider `sqlite`; models `PurchaseOrder`, `Invoice`,
   `InvoiceItem` (snake_case tables via `@@map`: `purchase_order`, `invoice`, `invoice_item`);
   `DATABASE_URL` env; scripts `prisma` / `@prisma/client` in `invesback/package.json`.

5. **version-reality** — `prisma ^6.19.3` / `@prisma/client ^6.19.3` matches the real sandbox
   (`invesback/package.json`), declared `sqlite-prisma-6` (L3). One migration
   `20260904073535_init` applied (`dev.db` present).

6. **independent-core** — yes: an embedded per-sandbox relational core, independent from the
   production `persistence.dataconnect` / `persistence.firestore` instances; it never holds
   production data.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
