---
file: php-8.2.md
doc-type: SPEC
level: L3
area: A2
position: 1
title: TECH_PHP_8_2
summary: How Akuri-OMA standardizes PHP 8.2 — namespaces and PSR-4, one class per
  file, strict typing policy, error handling and the no-framework assumption.
category: 01-principles
scope: the PHP language in this pack
technology: php
---

# 01 Principles / PHP 8.2

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: PHP 8.2 is the language runtime. This document fixes the language-level
conventions the pack enforces: namespaces, autoloading, file layout, typing and error
handling. It does not prescribe MVC or persistence.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=php; VERSION=8.2. The pack assumes PHP 8.2+ features: typed
properties, constructor promotion, `match`, `str_starts_with`, named arguments.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PSR4_NAMESPACES; ARCH_PATTERN=ONE_CLASS_PER_FILE.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=EXPLICIT_DEPENDENCIES; DESIGN_PATTERN=FAIL_CLOSED.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-NAMESPACES

WRITE INFO: a class in `src/<Layer>/<Name>.php` MUST declare `namespace <Layer>;` and
the file stem MUST equal `<Name>`. The autoloader maps the namespace to the folder.

### SECTION 02-FILES

WRITE INFO: one class, interface or trait per file. Functions and constants live in a
dedicated `helpers.php` or in the class that owns them; a mixed file is a violation.

### SECTION 03-TYPING

WRITE INFO: `declare(strict_types=1);` is RECOMMENDED for new files. Parameters and
returns SHOULD be typed; `mixed` SHOULD be avoided unless the value is genuinely
heterogeneous (for example decoded JSON).

### SECTION 04-ERRORS

WRITE INFO: errors are exceptions, not `die()`/`exit()`. Production MUST NOT display
errors; `display_errors` is governed by `APP_DEBUG`. Logs go through the application
logger or `error_log`, never to the response body.

### SECTION 05-DEPENDENCIES

WRITE INFO: the pack assumes no framework. Composer is OPTIONAL; if the project uses
it, the autoloader MUST remain PSR-4 compatible. A project that forbids Composer
(for example a vanilla MVC deployment) keeps a hand-written PSR-4 autoloader.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the principles hold when `php-psr4-autoload` and
`php-single-class-per-file` pass.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
