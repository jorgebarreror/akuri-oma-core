---
file: env-database-url.md
doc-type: RULE
level: L3
area: A2
position: 5
title: NEON_ENV_DATABASE_URL
summary: The Neon connection string is never hardcoded; it is read from the
  environment (`DATABASE_URL`) and loaded through the config module.
category: connection
scope: Repository using a Prisma schema with a NestJS backend.
gate: deterministic/check-env-database-url.py
actions: create, audit, fix
---

# RULE — env-database-url (Neon/Prisma)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: the Neon connection string MUST come from the environment
(`DATABASE_URL`) and be injected via the config module; NEVER hardcoded in source. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=neon. Applies to NestJS backends using Prisma.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PRISMA_ORM.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=ENV_DRIVEN_CONNECTION.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: no source file hardcodes a Neon `postgresql://` (or `postgres://`)
connection string literal. The client reads `DATABASE_URL` from env. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-env-database-url.py`; `--action=audit`
fails when a `postgres://`/`postgresql://` literal appears in source.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
