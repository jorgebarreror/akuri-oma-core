---
file: pgbouncer-transaction-pooler.md
doc-type: RULE
level: L3
area: A2
position: 11
title: PRISMA_PGBOUNCER_TRANSACTION_POOLER
summary: A transaction pooler (PgBouncer, e.g. port 6543) needs `pgbouncer=true` in
  the connection string and a `directUrl` for migrations, or prepared statements fail.
category: connection
scope: A Prisma repository whose connection may pass through a transaction pooler.
gate: deterministic/check-pgbouncer-transaction-pooler.py
actions: create, audit, fix
---

# RULE — pgbouncer-transaction-pooler (Prisma)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: when the Prisma connection targets a transaction pooler, the connection
string MUST set `pgbouncer=true` and the datasource MUST declare `directUrl` for
migrations. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=prisma. The pooler endpoint itself is declared by the product pack.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CONNECTION_POOLING.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DIRECT_URL_FOR_MIGRATIONS.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: a pooled connection URL (`:6543` or a `pooler` host) carries
`pgbouncer=true`, and `schema.prisma` declares `directUrl = env("...")`. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-pgbouncer-transaction-pooler.py`;
`--action=audit` fails when a pooled URL lacks `pgbouncer=true` or when no `directUrl`
is declared while a pooler is detected. Every printed line is redacted: URL
credentials become `://***:***@`, long tokens are masked, and any residual
credential pattern is replaced with `[redacted]`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
