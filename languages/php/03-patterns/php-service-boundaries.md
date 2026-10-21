---
file: php-service-boundaries.md
doc-type: SPEC
level: L3
area: A2
position: 1
title: PATTERN_PHP_SERVICE_BOUNDARIES
summary: The boundary pattern used by the PHP constructors — controllers translate
  HTTP, services own business rules and persistence, views render data; no SQL or
  output in the wrong layer.
category: 03-patterns
scope: the PHP MVC service boundary
technology: php
---

# 03 Patterns / PHP service boundaries

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the constructors create three artifacts that must not collapse into one
another. The boundary is the difference between a maintainable MVC application and a
controller that knows SQL and HTML at the same time.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=php; TEMPLATES=server-rendered PHP; PERSISTENCE=injected PDO
(owned by the data-access pack, not this pattern).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CONTROLLER_SERVICE_VIEW; ARCH_PATTERN=LAYERED_BOUNDARIES.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DEPENDENCY_INJECTION_BY_CONSTRUCTION;
DESIGN_PATTERN=SINGLE_RESPONSIBILITY.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-CONTROLLER

WRITE INFO: validates the request through the request abstraction, calls one or more
services, selects a view or a response, and returns. It does not build SQL, render
HTML inline or contain business rules.

### SECTION 02-SERVICE

WRITE INFO: owns the use case, the transaction and the persistence calls. It receives
validated values, returns arrays/objects, and never echoes, sets headers or reads
superglobals.

### SECTION 03-VIEW

WRITE INFO: receives data from the controller, escapes dynamic text and renders. It
does not query the database, call services or read request globals.

### SECTION 04-CHECK

WRITE INFO: `mvc-thin-controller` (strict ruleset) flags SQL in controllers;
`mvc-service-layer` and `mvc-view-no-logic` enforce the other two boundaries.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the pattern holds when the MVC ruleset passes and the constructors'
outputs keep the three responsibilities separate.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
