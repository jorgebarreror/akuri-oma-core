---
file: php-mvc.ruleset.md
doc-type: RULESET
level: L4
area: A2
position: 4
title: RULESET_PHP_MVC
summary: The PHP MVC architecture rules — one front controller, thin controllers, a
  service layer, view-only rendering and layer boundaries.
technology: php
applies-to: repository
rules: [mvc-front-controller-single, mvc-thin-controller, mvc-service-layer, mvc-view-no-logic, mvc-layer-boundaries]
---

# RULESET — php-mvc

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the architecture selection for a PHP MVC application. It keeps the
request flow and layer boundaries healthy; the strict rules fail while controllers
own SQL and views call services, and that failure is the architecture-debt report.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=php; APPLIES-TO=repository.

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

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in the
pack's `barrel.yaml` and all belong to technology `php`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
