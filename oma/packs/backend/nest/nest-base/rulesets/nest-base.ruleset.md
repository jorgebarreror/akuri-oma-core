---
file: nest-base.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 1
title: RULESET_NEST_BASE
summary: >-
  The neutral NestJS conventions every variant shares: file suffixes and one class
  per file. Not selectable on its own.
technology: nest
applies-to: module
rules: [controller-file-suffix, service-file-suffix, module-file-suffix, one-class-per-file]
---

# RULESET — nest-base

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: neutral conventions shared by every `nest` variant. A project never
declares this pack; variants incorporate it with `includes`.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=nest; APPLIES-TO=module.

## CHAPTER 3: THE-SELECTION

WRITE INFO: `controller-file-suffix`, `service-file-suffix`, `module-file-suffix`,
`one-class-per-file`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: valid when every selected rule resolves to a gate.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
