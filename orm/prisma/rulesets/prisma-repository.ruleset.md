---
file: prisma-repository.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 3
title: RULESET_PRISMA_REPOSITORY
summary: The aggregate selection of Prisma gates a repository must satisfy (schema +
  client + migration mechanics). It is NOT a procedure; product packs add their own.
technology: prisma
applies-to: repository
rules: [single-schema-of-record, model-has-id, snake-case-map, datasource-url-from-env, generator-pinned-output, client-generated-at-build, client-binary-shipped, migrations-exist, migration-naming, no-db-push-in-deploy, pgbouncer-transaction-pooler, bounded-queries]
---

# RULESET — prisma-repository

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the aggregate selection of Provider-agnostic Prisma gates a repository must
satisfy. It is composed BY REFERENCE and never mixes technologies; a database-product
pack contributes its own gates in a separate ruleset.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=prisma; APPLIES-TO=repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=RULESET_AS_SELECTION (gates by reference).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMPOSE_BY_REFERENCE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-SELECTION

### SECTION 01-RULES

WRITE INFO: this ruleset selects, by reference, the gates:
  - `single-schema-of-record`, `model-has-id`, `snake-case-map` — the schema of record.
  - `datasource-url-from-env` — the datasource url comes from `env("...")`.
  - `generator-pinned-output`, `client-generated-at-build`, `client-binary-shipped` — the client.
  - `migrations-exist`, `migration-naming`, `no-db-push-in-deploy` — the migration mechanics.
  - `pgbouncer-transaction-pooler` — a pooled connection sets `pgbouncer=true` and a `directUrl`.
  - `bounded-queries` — no unbounded `findMany()`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in the
barrel `barrel.yaml` and all belong to technology `prisma`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
