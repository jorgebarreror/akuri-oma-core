---
file: mvc-repository.ruleset.md
doc-type: RULESET
level: L4
area: A2
position: 1
title: RULESET_MVC_REPOSITORY
summary: The MVC baseline — one front controller, services that do not render or read
  request globals, and Core without upward dependencies.
technology: mvc
applies-to: repository
rules: [mvc-front-controller-single, mvc-service-layer, mvc-layer-boundaries]
---

# RULESET — mvc-repository

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the baseline an MVC repository must satisfy today. It keeps the request
flow and layer boundaries healthy without flagging known architecture debt.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=mvc; APPLIES-TO=repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=RULESET_AS_SELECTION.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMPOSE_BY_REFERENCE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-SELECTION

### SECTION 01-RULES

WRITE INFO: this ruleset selects, by reference:
  - `mvc-front-controller-single`
  - `mvc-service-layer`
  - `mvc-layer-boundaries`

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in
`barrel.yaml` and all belong to technology `mvc`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
