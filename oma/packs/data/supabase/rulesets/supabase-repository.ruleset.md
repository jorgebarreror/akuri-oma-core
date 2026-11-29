---
file: supabase-repository.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 1
title: RULESET_SUPABASE_REPOSITORY
summary: >-
  The named selection of gates a Supabase repository must satisfy to be valid.
  It is NOT a procedure: it only declares which rules (gates) apply.
technology: supabase
applies-to: repository
rules: [supabase-datasource-provider, supabase-direct-connection-for-migrate, supabase-rls-managed-outside-prisma, supabase-env-keys]
---

# RULESET — supabase-repository

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the named selection of gates that a Supabase repository must satisfy to be
valid. It is composed BY REFERENCE with the `prisma` ORM pack and never mixes
technologies.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=supabase; APPLIES-TO=repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=RULESET_AS_SELECTION (gates by reference).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMPOSE_BY_REFERENCE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-SELECTION

### SECTION 01-RULES

WRITE INFO: this ruleset selects, by reference, the gates:
  - `supabase-datasource-provider` — every Prisma datasource declares `provider = "postgresql"`.
  - `supabase-direct-connection-for-migrate` — migrations use the direct/session connection (5432), never the pooler (6543).
  - `supabase-rls-managed-outside-prisma` — Row Level Security is SQL under `supabase/migrations/`, never in `schema.prisma`.
  - `supabase-env-keys` — the `service_role` key comes from the environment, never hardcoded.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in the
barrel `barrel.yaml` and all belong to technology `supabase`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
