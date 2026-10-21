---
file: postgres-least-privilege-role.md
doc-type: RULE
level: L3
area: A2
position: 5
title: POSTGRES_LEAST_PRIVILEGE_ROLE
summary: Connection strings in source never use the `postgres` superuser; the
  application connects with a least-privilege role.
category: security
scope: Source files (`.ts`/`.js`/`.mjs`/`.cjs`/`.py`) of any repo connecting to PostgreSQL.
gate: deterministic/check-postgres-least-privilege-role.py
actions: create, audit, fix
---

# RULE — postgres-least-privilege-role (Postgres)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a PostgreSQL connection string MUST NOT use the `postgres` superuser;
the application connects with a least-privilege role. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=postgres. Applies to source files connecting to PostgreSQL.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PRISMA_ORM.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=LEAST_PRIVILEGE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: no source file contains a `postgresql://postgres:`/`postgres://postgres:`
literal or a `user=postgres` parameter. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-postgres-least-privilege-role.py`;
`--action=audit` fails when a superuser connection literal appears in source. When
none is found the gate PASSES.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
