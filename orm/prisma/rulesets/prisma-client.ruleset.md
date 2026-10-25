---
file: prisma-client.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 2
title: RULESET_PRISMA_CLIENT
summary: >-
  The named selection of gates a Prisma client build/deploy must satisfy to be
  valid. It is NOT a procedure: it only declares which rules (gates) apply.
technology: prisma
applies-to: deploy
rules: [generator-pinned-output, client-generated-at-build, client-binary-shipped, datasource-url-from-env]
---

# RULESET — prisma-client

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the named selection of gates that a Prisma client build and deploy must
satisfy to be valid. It is composed BY REFERENCE and never mixes technologies.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=prisma; APPLIES-TO=deploy.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=RULESET_AS_SELECTION (gates by reference).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMPOSE_BY_REFERENCE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-SELECTION

### SECTION 01-RULES

WRITE INFO: this ruleset selects, by reference, the gates:
  - `generator-pinned-output` — the generator declares provider and the client is pinned.
  - `client-generated-at-build` — `prisma generate` runs in the build, not at runtime.
  - `client-binary-shipped` — the final image copies the generated client / engine.
  - `datasource-url-from-env` — the datasource url comes from `env("...")`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in the
barrel `barrel.yaml` and all belong to technology `prisma`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
