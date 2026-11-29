---
file: controller-service-view.md
doc-type: SPEC
level: L3
area: A2
position: 2
title: PATTERN_CONTROLLER_SERVICE_VIEW
summary: The boundary contract between controller, service and view — who validates,
  who decides, who persists and who renders.
category: 03-patterns
scope: the MVC boundary contract
technology: mvc
---

# 03 Patterns / Controller-Service-View

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the boundary is the difference between a testable application and a
controller that knows SQL and HTML at the same time. Each layer has one reason to
change.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=mvc; language and persistence are composed by reference.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CONTROLLER_SERVICE_VIEW.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SINGLE_RESPONSIBILITY; DESIGN_PATTERN=DEPENDENCY_INJECTION.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-CONTROLLER

WRITE INFO: validates input through the request abstraction, calls services, selects a
view or response. No SQL, no business rule, no layout HTML.

### SECTION 02-SERVICE

WRITE INFO: implements the use case, owns the transaction and calls persistence. It
returns data; it does not render, echo or set headers.

### SECTION 03-VIEW

WRITE INFO: renders the data and escapes dynamic text. It does not query, call
services or read request globals.

### SECTION 04-DEBT

WRITE INFO: `mvc-thin-controller` fails while controllers still own SQL. That failure
is the architecture debt report, not a reason to weaken the rule.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the pattern holds when the baseline MVC ruleset passes and the strict
ruleset is used to measure remaining debt.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
