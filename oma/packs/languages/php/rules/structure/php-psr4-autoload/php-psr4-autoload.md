---
file: php-psr4-autoload.md
doc-type: RULE
level: L4
area: A2
position: 1
title: RULE_PHP_PSR4_AUTOLOAD
summary: Every PHP class under src/ lives in the folder that matches its namespace and uses the class name as file name.
category: structure
scope: PHP classes under src/ in a PSR-4 layout.
gate: deterministic/check-php-psr4-autoload.py
actions: create, audit, fix
---

# RULE — php-psr4-autoload

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the autoloader maps the first namespace segment to the folder under src/; a mismatch makes the class unresolvable.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=php; VERSION=8.2.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PSR4_AUTOLOAD.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=ONE_CLASS_PER_FILE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: for every class/interface/trait under `src/`, the declared namespace MUST equal the first folder under `src/` and the file stem MUST equal the declared type name. — MUST

### SECTION 02-THE-GATE

WRITE INFO: `deterministic/check-php-psr4-autoload.py` parses `namespace` and the first class-like declaration and reports every mismatch; files without a class-like declaration are skipped.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
