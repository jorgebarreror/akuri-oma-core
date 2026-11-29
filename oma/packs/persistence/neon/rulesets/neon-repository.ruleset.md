---
file: neon-repository.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 2
title: RULESET_NEON_REPOSITORY
summary: >-
  The named selection of gates a Neon/Prisma repository must satisfy to be
  valid. It is NOT a procedure: it only declares which rules (gates) apply.
technology: neon
applies-to: repository
rules: [prisma-migrations, env-database-url]
---

# RULESET — neon-repository

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the named selection of gates that a Neon/Prisma repository must satisfy to
be valid. It is composed BY REFERENCE and never mixes technologies.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=neon; APPLIES-TO=repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=RULESET_AS_SELECTION (gates by reference).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMPOSE_BY_REFERENCE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-SELECTION

### SECTION 01-RULES

WRITE INFO: this ruleset selects, by reference, the gates:
  - `prisma-migrations` — schema evolves via Prisma Migrate; `prisma/migrations/` holds the history.
  - `env-database-url` — the connection string comes from `DATABASE_URL`, never hardcoded.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in the
barrel `barrel.yaml` and all belong to technology `neon`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
