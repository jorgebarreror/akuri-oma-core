---
file: php-session-hardening.md
doc-type: RULE
level: L4
area: A2
position: 1
title: RULE_PHP_SESSION_HARDENING
summary: Session cookies are HttpOnly, cookie-only and SameSite=Lax or stricter.
category: security
scope: the session bootstrap in public/index.php.
gate: deterministic/check-php-session-hardening.py
actions: create, audit, fix
---

# RULE — php-session-hardening

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: session cookies are credentials; JavaScript access and cross-site submission must be constrained.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=php; VERSION=8.2.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=HARDENED_SESSION_BOOTSTRAP.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=LEAST_PRIVILEGE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: the session bootstrap MUST configure `cookie_httponly`, `use_only_cookies` and `cookie_samesite`. — MUST

### SECTION 02-THE-GATE

WRITE INFO: `deterministic/check-php-session-hardening.py` requires the three session flags in `public/index.php`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
