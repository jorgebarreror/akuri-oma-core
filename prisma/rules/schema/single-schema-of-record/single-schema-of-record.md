---
file: single-schema-of-record.md
doc-type: RULE
level: L3
area: A2
position: 1
title: PRISMA_SINGLE_SCHEMA_OF_RECORD
summary: A Prisma repository declares exactly one `schema.prisma`; it is the schema of
  record and the generated client is the only database access path.
category: schema
scope: A repository using Prisma (`**/schema.prisma`).
gate: deterministic/check-single-schema-of-record.py
actions: create, audit, fix
---

# RULE — single-schema-of-record (Prisma)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a repository MUST declare exactly one `schema.prisma`; it is the single
schema of record. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=prisma. Provider-agnostic; this rule never names a database product.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SCHEMA_OF_RECORD.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SINGLE_SOURCE_OF_TRUTH.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: exactly one `schema.prisma` exists in the repository (excluding
`node_modules`, `dist` and `.git`); the database is never described by ad-hoc DDL. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-single-schema-of-record.py`; `--action=audit`
fails when no schema exists or when more than one schema is declared.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the repository.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
