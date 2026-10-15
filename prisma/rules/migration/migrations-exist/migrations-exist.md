---
file: migrations-exist.md
doc-type: RULE
level: L3
area: A2
position: 8
title: PRISMA_MIGRATIONS_EXIST
summary: Schema changes are applied through Prisma Migrate; the migration history
  lives under `prisma/migrations` and is versioned.
category: migration
scope: A repository containing a Prisma schema.
gate: deterministic/check-migrations-exist.py
actions: create, audit, fix
---

# RULE — migrations-exist (Prisma)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: the schema is evolved through Prisma Migrate; `prisma/migrations/` MUST
exist and contain at least one migration folder with a `migration.sql`. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=prisma. Applies to any repo using a Prisma schema.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PRISMA_ORM.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=MIGRATION_HISTORY.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: `prisma/migrations/` exists, is versioned, and holds one folder per
applied migration (each with a `migration.sql`). — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-migrations-exist.py`; `--action=audit`
fails when the migrations folder is absent or empty.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
