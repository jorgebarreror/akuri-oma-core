---
file: pdo-error-mode-exception.md
doc-type: RULE
level: L4
area: A2
position: 1
title: RULE_PDO_ERROR_MODE_EXCEPTION
summary: PDO uses ERRMODE_EXCEPTION so failures cannot be silently ignored.
category: connection
scope: the PDO connection provider.
gate: deterministic/check-pdo-error-mode-exception.py
actions: create, audit, fix
---

# RULE — pdo-error-mode-exception

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: silent `false` returns hide database failures and corrupt the error handling of the application.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=pdo; PHP 8.2; the database product is composed by reference.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=EXPLICIT_ERRORS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=FAIL_CLOSED.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: the PDO connection MUST set `ATTR_ERRMODE` to `ERRMODE_EXCEPTION`. — MUST

### SECTION 02-THE-GATE

WRITE INFO: `deterministic/check-pdo-error-mode-exception.py` requires both settings in the PDO configuration.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
