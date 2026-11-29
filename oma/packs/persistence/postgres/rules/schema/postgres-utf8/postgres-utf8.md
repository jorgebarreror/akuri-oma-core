---
file: postgres-utf8.md
doc-type: RULE
level: L3
area: A2
position: 1
title: RULE_POSTGRES_UTF8
summary: PostgreSQL uses the UTF8 encoding at the schema and client connection.
category: schema
scope: database SQL and the PDO connection config.
gate: deterministic/check-postgres-utf8.py
actions: create, audit, fix
---

# RULE — postgres-utf8 (PostgreSQL)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the application stores Spanish accents and legal text; UTF8 is the only accepted encoding.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=postgres; VERSION=16.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PRODUCT_SCHEMA.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=FULL_UNICODE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: the schema and PDO connection MUST use UTF8 encoding. — MUST

### SECTION 02-THE-GATE

WRITE INFO: `deterministic/check-postgres-utf8.py` requires a UTF8 declaration and fails on LATIN1/SQL_ASCII.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
