---
file: supabase-direct-connection-for-migrate.md
doc-type: RULE
level: L3
area: A2
position: 3
title: SUPABASE_DIRECT_CONNECTION_FOR_MIGRATE
summary: Migrations and deploys MUST use the direct/session connection (port 5432),
  never the transaction pooler (port 6543), which cannot run DDL safely.
category: migration
scope: Migration and deploy contexts of a Supabase repository (Dockerfile, compose, CI, scripts).
gate: deterministic/check-supabase-direct-connection-for-migrate.py
actions: create, audit, fix
---

# RULE — supabase-direct-connection-for-migrate (Supabase)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a migration MUST use the direct/session connection on port 5432; it MUST
NOT use the transaction pooler on port 6543. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=supabase. This rule applies ONLY to migration and deploy contexts.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=DIRECT_SESSION_CONNECTION.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DETERMINISTIC_DEPLOY; DESIGN_PATTERN=NEVER_MIX_TECHNOLOGIES.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: no deploy context (Dockerfile, compose file, CI config, shell script or
package.json script) references a Supabase pooler URL on `:6543`; migrations address
the database on the direct/session port 5432. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-supabase-direct-connection-for-migrate.py`;
`--action=audit` fails listing every deploy context that references a pooler URL on
`:6543`, and passes when none is found.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the migration contexts.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
