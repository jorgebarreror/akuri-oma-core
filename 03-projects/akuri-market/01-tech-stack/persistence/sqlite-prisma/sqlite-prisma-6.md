---
file: sqlite-prisma-6.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: SQLITE_PRISMA_6
summary: 1. **technology** — the implementation actually used
category: sqlite-prisma
scope: the sqlite-prisma specification
---

# Tech-Stack — SQLite + Prisma v6 (persistence, sandbox

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: 1. **technology** — the implementation actually used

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

## Fields

1. **technology** — the implementation actually used
   - `persistence.sqlite-prisma` — SQLite file store via Prisma ORM, the SANDBOX relational store of `akuri-back`. Sandbox-only, never production.

2.. **major-version** — real version read from the repo
   - 6 — `@prisma/client ^6.x` in `akuri-back/package.json`.


3.. **layer** — persistence | backend | frontend
   - persistence.


4.. **scope-role** — what this technology is FOR
   - Local relational persistence for the `akuri-back` sandbox, "as real as possible" against a real DB engine without touching production (Data Connect. It replicates the DB shape of the operational store with an isolated SQLite file.



5.. **capabilities** — what features may rely on it providing
   - Relational storage, Prisma schema/migrations, generated typed client, transactions.



6.. **depends-on** — dependency registry
   - `backend.nestjs.api` (consumes the Prisma client inside the sandbox adapters). No production store dependency.



7.. **canonical-files** — the technology-native file inventory (whitelist)
   - `prisma/schema.prisma`, `prisma/dev.db`, generated Prisma client.



8.. **compliance** — the rule bricks that govern this tech, grouped per layer
   - persistence: canonical-files, sandbox-isolation (never connects to dataconnect/firestore in the sandbox).



## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
