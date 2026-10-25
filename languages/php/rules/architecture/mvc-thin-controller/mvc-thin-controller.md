---
file: mvc-thin-controller.md
doc-type: RULE
level: L4
area: A2
position: 1
title: RULE_MVC_THIN_CONTROLLER
summary: Controllers translate HTTP and delegate business rules and persistence to services.
category: architecture
scope: the controllers folder.
gate: deterministic/check-mvc-thin-controller.py
actions: create, audit, fix
basis: methodologies/general/architecture-patterns/structural/mvc.md
---

# RULE — mvc-thin-controller

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: a controller that owns SQL cannot be tested, reused or replaced independently from the database.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=mvc (methodology); the default gate layout is a PHP MVC
repository, with directory overrides available.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CONTROLLER_SERVICE_VIEW.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=THIN_CONTROLLER.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: controllers MUST NOT contain SQL, PDO calls or direct database access. — MUST

### SECTION 02-THE-GATE

WRITE INFO: `deterministic/check-mvc-thin-controller.py` scans the controllers folder for SQL keywords, PDO calls and database configuration references. It is the strict architecture-debt indicator.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
