---
file: php-security.ruleset.md
doc-type: RULESET
level: L4
area: A2
position: 2
title: RULESET_PHP_SECURITY
summary: The PHP 8.2 security baseline — secrets from the environment, debug off,
  CSRF on web POST, hardened sessions and validated uploads.
technology: php
applies-to: repository
rules: [php-secrets-from-env, php-debug-off, php-csrf-on-post, php-session-hardening, php-upload-mime]
---

# RULESET — php-security

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the security baseline for a PHP application that handles identities,
documents and credentials.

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
