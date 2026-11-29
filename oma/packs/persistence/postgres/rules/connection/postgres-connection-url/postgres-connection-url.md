---
file: postgres-connection-url.md
doc-type: RULE
level: L3
area: A2
position: 2
title: POSTGRES_CONNECTION_URL
summary: The PostgreSQL connection string is never hardcoded; it comes from the
  environment and is injected via the config module.
category: connection
scope: Source files (`.ts`/`.js`/`.mjs`/`.cjs`/`.py`) of any repo connecting to PostgreSQL.
gate: deterministic/check-postgres-connection-url.py
actions: create, audit, fix
---

# RULE — postgres-connection-url (Postgres)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: the PostgreSQL connection string MUST come from the environment and be
injected via the config module; NEVER hardcoded in source. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=postgres. Applies to backends connecting to PostgreSQL.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PRISMA_ORM.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=ENV_DRIVEN_CONNECTION.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: no source file hardcodes a `postgres://` or `postgresql://` connection
string literal; the client reads the URL from env. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-postgres-connection-url.py`;
`--action=audit` fails when a `postgres://`/`postgresql://` literal appears in
source, skipping `node_modules`, `dist`, `.git`, `prisma/migrations` and `.env.example`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
