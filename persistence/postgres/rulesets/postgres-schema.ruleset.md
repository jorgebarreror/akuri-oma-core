---
file: postgres-schema.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 2
title: RULESET_POSTGRES_SCHEMA
summary: The PostgreSQL product/schema baseline — UTF8, identity keys, jsonb payloads
  and lowercase snake_case identifiers. Access-agnostic; composes with PDO or Prisma.
technology: postgres
applies-to: schema
rules: [postgres-utf8, postgres-identity, postgres-jsonb, postgres-snake-case]
---

# RULESET — postgres-schema

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the product/schema baseline every PostgreSQL 16 database must satisfy,
independent of the access technology.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=postgres; APPLIES-TO=schema.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=RULESET_AS_SELECTION.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMPOSE_BY_REFERENCE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-SELECTION

### SECTION 01-RULES

WRITE INFO: this ruleset selects, by reference:
  - `postgres-utf8`
  - `postgres-identity`
  - `postgres-jsonb`
  - `postgres-snake-case`

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in
`barrel.yaml` and all belong to technology `postgres`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
