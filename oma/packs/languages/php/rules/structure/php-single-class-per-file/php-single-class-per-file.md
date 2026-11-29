---
file: php-single-class-per-file.md
doc-type: RULE
level: L4
area: A2
position: 1
title: RULE_PHP_SINGLE_CLASS_PER_FILE
summary: Each PHP file under src/ declares at most one class, interface or trait.
category: structure
scope: PHP files under src/.
gate: deterministic/check-php-single-class-per-file.py
actions: create, audit, fix
---

# RULE — php-single-class-per-file

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: one class per file keeps the PSR-4 mapping unambiguous and the diff focused.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=php; VERSION=8.2.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=ONE_CLASS_PER_FILE.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SINGLE_RESPONSIBILITY.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: each PHP file under `src/` MUST declare at most one class, interface or trait. — MUST

### SECTION 02-THE-GATE

WRITE INFO: `deterministic/check-php-single-class-per-file.py` counts class-like declarations per file and fails when a file has more than one.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
