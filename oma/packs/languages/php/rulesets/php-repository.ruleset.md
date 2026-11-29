---
file: php-repository.ruleset.md
doc-type: RULESET
level: L4
area: A2
position: 3
title: RULESET_PHP_REPOSITORY
summary: The complete PHP 8.2 baseline — structural rules plus the security rules, for
  repositories that want one selection instead of two.
technology: php
applies-to: repository
rules: [php-psr4-autoload, php-single-class-per-file, php-request-abstraction, php-secrets-from-env, php-debug-off, php-csrf-on-post, php-session-hardening, php-upload-mime]
---

# RULESET — php-repository

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the complete PHP baseline, composed from the structural and security
rules. Use it for a single-instance repository; use `php-core` and `php-security`
separately when a project needs to scope them.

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
  - `php-secrets-from-env`
  - `php-debug-off`
  - `php-csrf-on-post`
  - `php-session-hardening`
  - `php-upload-mime`

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in the
pack's `barrel.yaml` and all belong to technology `php`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
