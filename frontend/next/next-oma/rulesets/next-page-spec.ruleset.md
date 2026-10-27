---
file: next-page-spec.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 1
title: RULESET_NEXT_PAGE_SPEC
summary: >-
  The named selection of gates a page-spec (the declared page contract) must
  satisfy to be valid in Next.js. It is NOT a procedure: it only declares which rules apply.
technology: next
applies-to: page-spec
rules: [page-spec-declared]
---

# RULESET — next-page-spec

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the named selection of gates that an artifact of kind `page-spec` must
satisfy to be valid in Next.js. It composes by reference and never mixes technologies.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next; APPLIES-TO=page-spec.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=RULESET_AS_SELECTION (gates by reference).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMPOSE_BY_REFERENCE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-SELECTION

### SECTION 01-RULES

WRITE INFO: this ruleset selects, by reference, the gate:
  - `page-spec-declared` — every Next.js page declares a complete page-spec before it is built.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in the
barrel `barrel.yaml` and all belong to technology `next`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
