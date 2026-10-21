---
file: security.md
doc-type: SPEC
level: L3
area: A2
position: 1
title: PHP_SECURITY_PRINCIPLES
summary: The security baseline of the PHP pack — input through one request
  abstraction, output escaping, secrets from the environment, debug off, CSRF on
  web POST routes, hardened sessions and validated uploads.
category: 01-principles
scope: the PHP security rules of this pack
technology: php
---

# 01 Principles / PHP security

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the application handles identities, legal documents and credentials.
Security is a property of the language layer, not an optional module.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=php; SESSION=native PHP session; UPLOADS=`fileinfo`.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SINGLE_INPUT_BOUNDARY; ARCH_PATTERN=ESCAPE_ON_OUTPUT.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=FAIL_CLOSED; DESIGN_PATTERN=LEAST_PRIVILEGE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-INPUT

WRITE INFO: controllers, services and views MUST NOT read `$_GET`, `$_POST` or
`$_REQUEST`. Input is read through the application request object, which validates
and normalizes it.

### SECTION 02-OUTPUT

WRITE INFO: dynamic text is escaped at render time. The application provides one
escape helper (`e()` or equivalent) and views use it consistently.

### SECTION 03-SECRETS

WRITE INFO: salts, keys, tokens and database credentials come from environment
variables. `dev-only-change-me` is an explicit development placeholder, never a
production value.

### SECTION 04-DEBUG

WRITE INFO: `display_errors` is off by default and enabled only when `APP_DEBUG` is
true. Production never exposes paths, stack traces or SQL errors.

### SECTION 05-CSRF

WRITE INFO: every state-changing web route (POST/PUT/PATCH/DELETE) passes through CSRF
middleware. Stateless API routes under `/api/` use their own authentication and are
explicitly excluded.

### SECTION 06-SESSION

WRITE INFO: session cookies are `HttpOnly`, `SameSite=Lax` (or stricter) and use
cookies only. `session.use_strict_mode` is recommended.

### SECTION 07-UPLOADS

WRITE INFO: uploads validate real MIME with `finfo`, enforce an allow-list, a maximum
size and a safe destination outside the executable web root where possible. The
original filename is never trusted.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the principles hold when `php-security.ruleset.md` passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
