---
file: php-request-abstraction.md
doc-type: RULE
level: L4
area: A2
position: 1
title: RULE_PHP_REQUEST_ABSTRACTION
summary: HTTP input is read through the application request abstraction, never through superglobals.
category: security
scope: PHP code in src/ and public/, except src/Core/Request.php.
gate: deterministic/check-php-request-abstraction.py
actions: create, audit, fix
---

# RULE — php-request-abstraction

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: a single input boundary centralizes validation and keeps controllers, services and views independent from HTTP globals.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=php; VERSION=8.2.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SINGLE_INPUT_BOUNDARY.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SINGLE_ENTRY_FOR_INPUT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: only `src/Core/Request.php` MAY read `$_GET`, `$_POST` or `$_REQUEST`; every other file MUST obtain input from a request object. — MUST

### SECTION 02-THE-GATE

WRITE INFO: `deterministic/check-php-request-abstraction.py` scans `src/` and `public/`, skips `src/Core/Request.php`, and reports direct superglobal access.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
