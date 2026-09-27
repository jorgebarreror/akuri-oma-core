---
file: sqlite-prisma.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: SQLITE_PRISMA
summary: Fill this form to produce a conforming tech-stack artifact.
category: sqlite
scope: the sqlite specification
---

# Tech-Stack — Prisma + SQLite (persistence, sandbox)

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

WRITE INFO: > File: 01-tech-stack/persistence/sqlite/sqlite-prisma.md
> Produced by: how-to-write-a-tech-stack.template.md
> Level: L3

Fill this form to produce a conforming tech-stack artifact.

## Fields

1. **technology** — the implementation actually used
   - `persistence.sqlite.prisma` — SQLite (file-backed) as the relational store of the invesback sandbox, accessed through the Prisma ORM (`@prisma/client`).

2. **major-version** — real version read from the repo
   - SQLite (embedded, no version pin) / Prisma `6.19.3` — `prisma/package.json` + `@prisma/client@6.19.3` in `invesback/package.json`.

3. **layer** — persistence | backend | frontend
   - persistence.

4. **scope-role** — what this technology is FOR
   - Sandbox-only relational persistence for the invesback instance: lets modules (orders, invoice) be exercised with a REAL database and durable data, instead of in-memory repositories. It is a TRY/LAB persistence — NOT the ecosystem operational DB (that is `persistence.dataconnect`).

5. **capabilities** — what features may rely on it providing
   - Durable ACID relational storage in a single file (`prisma/dev.db`), typed client (`PrismaClient`), migrations (`prisma migrate`), relational integrity (master-detail FK).

6. **depends-on** — dependency registry
   - `backend.nestjs.api` (the invesback instance consumes the generated client via `PrismaService`); replaces (for the sandbox) the in-memory adapters that previously fulfilled the repository ports.

7. **canonical-files** — the technology-native file inventory (whitelist)
   - `prisma/schema.prisma`, `prisma/migrations/`, `prisma/dev.db`, `.env` (`DATABASE_URL`), generated `@prisma/client`.

8. **compliance** — the rule bricks that govern this tech, grouped per layer
   - persistence: canonical-files, db-table-naming (camelCase Prisma model mapping `@@map` to snake_case), ports-adapters (domain never touches Prisma — rule domain-pure), migration-before-change.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
