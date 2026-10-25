---
file: mvc-service-layer.md
doc-type: RULE
level: L4
area: A2
position: 1
title: RULE_MVC_SERVICE_LAYER
summary: Services own business rules and persistence and never render or read request globals.
category: architecture
scope: the services folder.
gate: deterministic/check-mvc-service-layer.py
actions: create, audit, fix
basis: methodologies/general/architecture-patterns/structural/mvc.md
---

# RULE — mvc-service-layer

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the service layer is reusable from HTTP, CLI and jobs only if it is independent from rendering and request globals.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=mvc (methodology); the default gate layout is a PHP MVC
repository, with directory overrides available.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CONTROLLER_SERVICE_VIEW.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SERVICE_LAYER.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: services MUST NOT echo, render, set response headers or read request superglobals. — MUST

### SECTION 02-THE-GATE

WRITE INFO: `deterministic/check-mvc-service-layer.py` scans the services folder for echo/print, view rendering, response helpers and superglobals.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
