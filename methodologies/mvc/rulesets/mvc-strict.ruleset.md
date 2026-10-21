---
file: mvc-strict.ruleset.md
doc-type: RULESET
level: L4
area: A2
position: 2
title: RULESET_MVC_STRICT
summary: The strict MVC selection — the baseline plus thin controllers and view-only
  rendering. Failures are the architecture-debt report, not a reason to weaken the
  rules.
technology: mvc
applies-to: repository
rules: [mvc-front-controller-single, mvc-thin-controller, mvc-service-layer, mvc-view-no-logic, mvc-layer-boundaries]
---

# RULESET — mvc-strict

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the target selection for a clean MVC codebase. It adds the two rules that
fail while controllers own SQL and views call services; those failures measure the
remaining debt.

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
  - `mvc-thin-controller`
  - `mvc-service-layer`
  - `mvc-view-no-logic`
  - `mvc-layer-boundaries`

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in
`barrel.yaml` and all belong to technology `mvc`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
