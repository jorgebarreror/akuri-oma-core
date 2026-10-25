---
file: postgres-repository.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 1
title: RULESET_POSTGRES_REPOSITORY
summary: >-
  The named selection of gates a PostgreSQL-backed repository must satisfy to be
  valid. It is NOT a procedure: it only declares which rules (gates) apply.
technology: postgres
applies-to: repository
rules: [postgres-datasource-provider, postgres-connection-url, postgres-direct-url-for-migrate, postgres-version-pinned, postgres-least-privilege-role]
---

# RULESET — postgres-repository

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the named selection of gates that a PostgreSQL-backed repository must
satisfy to be valid. It is composed BY REFERENCE and never mixes technologies.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=postgres; APPLIES-TO=repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=RULESET_AS_SELECTION (gates by reference).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMPOSE_BY_REFERENCE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-SELECTION

### SECTION 01-RULES

WRITE INFO: this ruleset selects, by reference, the gates:
  - `postgres-datasource-provider` — the Prisma datasource declares `provider = "postgresql"`.
  - `postgres-connection-url` — no hardcoded `postgres://`/`postgresql://` literal in source.
  - `postgres-direct-url-for-migrate` — a pooled connection declares a `directUrl` for migrations.
  - `postgres-version-pinned` — a `postgres:` image pins a major version and is not `latest`.
  - `postgres-least-privilege-role` — connection strings never use the `postgres` superuser.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in the
barrel `barrel.yaml` and all belong to technology `postgres`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
