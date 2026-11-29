---
file: php-secrets-from-env.md
doc-type: RULE
level: L4
area: A2
position: 1
title: RULE_PHP_SECRETS_FROM_ENV
summary: Secret material comes from environment variables, not from committed config literals.
category: security
scope: PHP files under config/.
gate: deterministic/check-php-secrets-from-env.py
actions: create, audit, fix
---

# RULE — php-secrets-from-env

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: a committed secret cannot be rotated safely and leaks through repository history.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=php; VERSION=8.2.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=ENV_DRIVEN_CONFIG.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=NO_SECRETS_IN_SOURCE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: secret-bearing config values MUST be assigned from `getenv()`; the only literal allowed is the development placeholder `dev-only-change-me`. — MUST

### SECTION 02-THE-GATE

WRITE INFO: `deterministic/check-php-secrets-from-env.py` scans `config/*.php` and fails on a secret-bearing key with a quoted literal of 12+ characters unless it reads `getenv()` or uses the placeholder.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
