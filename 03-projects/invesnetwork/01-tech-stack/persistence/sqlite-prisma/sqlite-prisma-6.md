---
file: sqlite-prisma-6.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: SQLITE_PRISMA_6
summary: Fill this form to produce a conforming tech-stack artifact.
category: sqlite-prisma
scope: the sqlite-prisma specification
---

# Tech-Stack — SQLite + Prisma ORM (persistence, sandbox)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Fill this form to produce a conforming tech-stack artifact.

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

WRITE INFO: > File: 01-tech-stack/persistence/sqlite-prisma/sqlite-prisma-6.md
> Produced by: how-to-write-a-tech-stack.template.md
> Level: L3

Fill this form to produce a conforming tech-stack artifact.

## Fields

1. **technology** — the implementation actually used
   - `persistence.sqlite-prisma` — SQLite (embedded file database) persisted trough the **Prisma ORM**
     (`prisma` / `@prisma/client`). Used as the SANDBOX persistence for the `invesback` instance:
     a real, runnable relational store for the Akuri-OMA ports/adapters pattern, WITHOUT an external
     database server. It is a sandbox stand-in; production uses `persistence.dataconnect`.

2. **major-version** — real version read from the repo
   - 6 — `prisma ^6.19.3`, `@prisma/client ^6.19.3` in `invesback/package.json`. File named
     `sqlite-prisma-6.md`.

3. **layer** — persistence | backend | frontend
   - persistence (file-backed, per-instance).

4. **scope-role** — what this technology is FOR
   - Local relational persistence for the `invesback` sandbox: mirrors the domain entities
     (PurchaseOrder, Invoice, InvoiceItem) so port/adapters have a real store; Prisma Client is the
     adapter's data gateway. NOT for production data — it never connects to business Data Connect.

5. **capabilities** — what features may rely on it providing
   - Relational tables mirroring entities, Prisma migrations (`prisma migrate`), typed Client
     (CRUD), per-environment SQLite file (`DATABASE_URL`), foreign keys mirroring master-detail.

6. **depends-on** — dependency registry
   - `backend.nestjs.api` (the invesback sandbox instance consumes it); sibling of the production
     `persistence.dataconnect` (which it stands in for in the sandbox).

7. **canonical-files** — the technology-native file inventory (whitelist)
   - `prisma/schema.prisma`, `prisma/migrations/*/migration.sql`, `.env` `DATABASE_URL`, SQLite
     file `prisma/dev.db`, `generator`/`datasource` blocks.

8. **compliance** — the rule bricks that govern this tech, grouped per layer
   - persistence: canonical-files (prisma/schema.prisma), entity-mirroring (models mirror domain
     entities), sandbox-only (never the source of truth for production records), db-table-naming
     (`@@map` snake_case).

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
