---
file: dataconnect-schema.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 1
title: RULESET_DATACONNECT_SCHEMA
summary: >-
  The named selection of gates a Data Connect schema must satisfy to be valid. It
  is NOT a procedure: it only declares which rules (gates) apply.
technology: dataconnect
applies-to: schema
rules: [schema-unique-type-names, schema-table-has-key]
---

# RULESET — dataconnect-schema

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the named selection of gates that a Data Connect schema must satisfy to be
valid. It is composed BY REFERENCE and never mixes technologies.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=dataconnect; APPLIES-TO=schema.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=RULESET_AS_SELECTION (gates by reference).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMPOSE_BY_REFERENCE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-SELECTION

### SECTION 01-RULES

WRITE INFO: this ruleset selects, by reference, the gates:
  - `schema-unique-type-names` — a `type` name is unique across the whole schema.
  - `schema-table-has-key` — every `@table` type declares `id` or a composite `key:`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in the
barrel `barrel.yaml` and all belong to technology `dataconnect`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
