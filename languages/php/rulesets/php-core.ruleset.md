---
file: php-core.ruleset.md
doc-type: RULESET
level: L4
area: A2
position: 1
title: RULESET_PHP_CORE
summary: The PHP 8.2 structural baseline — PSR-4 autoloading, one class per file and a
  single request abstraction.
technology: php
applies-to: repository
rules: [php-psr4-autoload, php-single-class-per-file, php-request-abstraction]
---

# RULESET — php-core

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the structural baseline every PHP 8.2 repository must satisfy before
security or architecture rules are applied.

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
  - `php-psr4-autoload`
  - `php-single-class-per-file`
  - `php-request-abstraction`

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in the
pack's `barrel.yaml` and all belong to technology `php`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
