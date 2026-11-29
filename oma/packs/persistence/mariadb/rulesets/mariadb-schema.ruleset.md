---
file: mariadb-schema.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 2
title: RULESET_MARIADB_SCHEMA
summary: The MariaDB product/schema baseline — utf8mb4 only, InnoDB tables and
  lowercase snake_case identifiers. It is access-agnostic and composes with Prisma or
  PDO.
technology: mariadb
applies-to: schema
rules: [mariadb-utf8mb4-charset, mariadb-innodb-engine, mariadb-snake-case]
---

# RULESET — mariadb-schema

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the product/schema baseline every MariaDB database must satisfy,
independent of the access technology. It is the PDO-friendly alternative to the
Prisma-specific `mariadb-repository` selection.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=mariadb; APPLIES-TO=schema.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=RULESET_AS_SELECTION.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMPOSE_BY_REFERENCE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-SELECTION

### SECTION 01-RULES

WRITE INFO: this ruleset selects, by reference:
  - `mariadb-utf8mb4-charset`
  - `mariadb-innodb-engine`
  - `mariadb-snake-case`

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in
`barrel.yaml` and all belong to technology `mariadb`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
