---
file: prisma-schema.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 1
title: RULESET_PRISMA_SCHEMA
summary: >-
  The named selection of gates a Prisma schema must satisfy to be valid. It is
  NOT a procedure: it only declares which rules (gates) apply.
technology: prisma
applies-to: schema
rules: [single-schema-of-record, model-has-id, snake-case-map, datasource-url-from-env, generator-pinned-output]
---

# RULESET — prisma-schema

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the named selection of gates that a Prisma schema must satisfy to be valid.
It is composed BY REFERENCE and never mixes technologies.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=prisma; APPLIES-TO=schema.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=RULESET_AS_SELECTION (gates by reference).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMPOSE_BY_REFERENCE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-SELECTION

### SECTION 01-RULES

WRITE INFO: this ruleset selects, by reference, the gates:
  - `single-schema-of-record` — exactly one `schema.prisma` is the schema of record.
  - `model-has-id` — every model declares `@id` or a composite `@@id`.
  - `snake-case-map` — models/fields map to `snake_case` via `@@map`/`@map`.
  - `datasource-url-from-env` — the datasource url comes from `env("...")`.
  - `generator-pinned-output` — the generator declares provider and the client is pinned.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in the
barrel `barrel.yaml` and all belong to technology `prisma`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
