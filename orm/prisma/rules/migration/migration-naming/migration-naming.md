---
file: migration-naming.md
doc-type: RULE
level: L3
area: A2
position: 9
title: PRISMA_MIGRATION_NAMING
summary: Each Prisma migration folder follows `<timestamp>_<snake_name>` and holds a
  `migration.sql`, keeping histories ordered and diffable.
category: migration
scope: The `<schema-dir>/migrations/` tree next to a Prisma schema.
gate: deterministic/check-migration-naming.py
actions: create, audit, fix
---

# RULE — migration-naming (Prisma)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: every migration folder MUST be named `<sequence>_<snake_case>` (a numeric
prefix, canonically a 14-digit timestamp) and contain a `migration.sql`. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=prisma.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=MIGRATION_HISTORY.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DETERMINISTIC_ORDER.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: each folder in `<schema-dir>/migrations/` (the directory fixed next to
`schema.prisma`, with no recursive fallback; except `migration_lock.toml`) matches
`^[0-9]{1,14}_[a-z0-9_]+$` and contains `migration.sql`. A `migrations/` folder
elsewhere is NOT audited. If no `schema.prisma` is found the rule FAILS. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-migration-naming.py`; `--action=audit`
fails when there is no `schema.prisma`, when the migrations directory next to the
schema is absent, or listing every folder that violates the pattern or lacks
`migration.sql`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
