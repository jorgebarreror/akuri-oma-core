---
file: php-debug-off.md
doc-type: RULE
level: L4
area: A2
position: 1
title: RULE_PHP_DEBUG_OFF
summary: Error display is governed by APP_DEBUG and is never hardcoded on.
category: security
scope: public/index.php and any bootstrap file that configures PHP errors.
gate: deterministic/check-php-debug-off.py
actions: create, audit, fix
---

# RULE — php-debug-off

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: stack traces and absolute paths are reconnaissance material in production.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=php; VERSION=8.2.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=ENV_DRIVEN_BOOTSTRAP.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=FAIL_CLOSED.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: `display_errors` MUST be governed by `APP_DEBUG` (or the application debug flag) and MUST NOT be a literal `1`. — MUST

### SECTION 02-THE-GATE

WRITE INFO: `deterministic/check-php-debug-off.py` fails when a literal `1` is assigned to `display_errors` or when `APP_DEBUG` does not appear in the bootstrap.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
