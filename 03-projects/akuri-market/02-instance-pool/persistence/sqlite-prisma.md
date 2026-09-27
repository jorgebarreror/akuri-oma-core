---
file: sqlite-prisma.md
doc-type: INSTANCE
level: L4
area: A2
position: 1
title: SQLITE_PRISMA
summary: The AkuriMarket sandbox relational store (SQLite via Prisma ORM) for akuri-back.
layer: persistence
technology: sqlite-prisma
instance: The AkuriMarket sandbox relational store (SQLite via Prisma ORM) for akuri-back.
repo-location: akuri-back/prisma/ (schema.prisma, dev.db).
path: schema.prisma
entry-point: Prisma client generated from schema.prisma, consumed inside akuri-back adapters.
status: declared
ruleset: []
---

# Instance Pool — SQLite + Prisma (persistence, sandbox)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: 1. **instance** — ONE concrete deployment of the technology in the repo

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

1. **instance** — ONE concrete deployment of the technology in the repo
   - The AkuriMarket sandbox relational store (SQLite via Prisma ORM) for `akuri-back`.

2. **repo-location** — `akuri-back/prisma/` (`schema.prisma`, `dev.db`).

3. **entry-point** — Prisma client generated from `schema.prisma`, consumed inside `akuri-back` adapters.

4. **naming** — sandbox store; mirrors the operational DB shape but isolated.

5. **version-reality** — `@prisma/client ^6.x` matches tech-stack `persistence/sqlite-prisma/sqlite-prisma-6.md` (L3).

6. **independent-core** — yes: sandbox-only, never connects to Data Connect/Firestore (isolation policy — MUST).

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
