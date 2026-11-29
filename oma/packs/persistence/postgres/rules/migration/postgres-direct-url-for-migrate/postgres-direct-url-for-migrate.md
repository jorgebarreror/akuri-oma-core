---
file: postgres-direct-url-for-migrate.md
doc-type: RULE
level: L3
area: A2
position: 3
title: POSTGRES_DIRECT_URL_FOR_MIGRATE
summary: When a pooled connection is used, the Prisma schema declares
  `directUrl = env("DIRECT_URL")` so migrations bypass the pooler.
category: migration
scope: Prisma schema files (`prisma/schema.prisma`) of a repo using a pooled connection.
gate: deterministic/check-postgres-direct-url-for-migrate.py
actions: create, audit, fix
---

# RULE — postgres-direct-url-for-migrate (Postgres)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: when a pooled connection is used (a pgbouncer or connection-pooler
hint), the Prisma `datasource` MUST declare `directUrl = env("DIRECT_URL")` so
migrations reach the database directly. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=postgres. Applies to Prisma schemas connecting through a pooler.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PRISMA_ORM.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=ENV_DRIVEN_CONNECTION; DESIGN_PATTERN=MIGRATION_HISTORY.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: when a pooled connection is detected, `schema.prisma` declares
`directUrl = env("DIRECT_URL")` on the datasource block. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-postgres-direct-url-for-migrate.py`;
`--action=audit` fails when a pooler hint is present and no schema declares a
`directUrl`. When no pooler is detected the gate PASSES.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
