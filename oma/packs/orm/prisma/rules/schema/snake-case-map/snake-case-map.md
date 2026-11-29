---
file: snake-case-map.md
doc-type: RULE
level: L3
area: A2
position: 3
title: PRISMA_SNAKE_CASE_MAP
summary: Every Prisma model and multi-word field maps to `snake_case` in the database
  via `@@map` / `@map`, keeping the physical schema stable and readable.
category: schema
scope: Prisma schema files (`prisma/schema.prisma`).
gate: deterministic/check-snake-case-map.py
actions: create, audit, fix
---

# RULE — snake-case-map (Prisma)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: every Prisma `model` MUST map its table with `@@map("snake_case")`, and
every camelCase field MUST map its column with `@map("snake_case")`. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=prisma.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PRISMA_ORM.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=STABLE_PHYSICAL_SCHEMA.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: each `model` declares `@@map("<snake_case>")`; each field whose name is not
already `snake_case` declares `@map("<snake_case>")`. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-snake-case-map.py`; `--action=audit` fails
listing every model missing `@@map` and every unmapped camelCase field.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the Prisma schema.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
