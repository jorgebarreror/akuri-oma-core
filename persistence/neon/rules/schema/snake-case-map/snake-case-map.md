---
file: snake-case-map.md
doc-type: RULE
level: L3
area: A2
position: 3
title: NEON_SNAKE_CASE_MAP
summary: In a Prisma schema, every model maps its table to `snake_case` via `@@map`;
  model/field names stay PascalCase/camelCase (Prisma default column = field name).
category: schema
scope: Prisma schema files (`prisma/schema.prisma`).
gate: deterministic/check-snake-case-map.py
actions: create, audit, fix
---

# RULE — snake-case-map (Neon/Prisma)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: every model maps its table to `snake_case` via `@@map`; model names stay
PascalCase and field names camelCase (Prisma's default column = field name). — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=neon. Applies ONLY within Prisma schemas.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PRISMA_ORM.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SNAKE_CASE_TABLES (tables `snake_case`; columns follow Prisma default).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: a multi-word model name (e.g. `SchoolProfile`) maps its table to
`snake_case` via `@@map("school_profiles")`. Tables are `snake_case`; columns follow
Prisma's default (column = field name). — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-snake-case-map.py`; `--action=audit` fails
listing every multi-word model that lacks a `@@map`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the Prisma schema.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
