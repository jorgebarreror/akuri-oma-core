---
file: front-controller.md
doc-type: SPEC
level: L3
area: A2
position: 1
title: PATTERN_FRONT_CONTROLLER
summary: The front-controller request flow — one public entry point, rewrite rules,
  bootstrap, router and middleware chain.
category: 03-patterns
scope: the MVC front controller
technology: mvc
---

# 03 Patterns / Front controller

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: a single entry point centralizes bootstrap, security and routing. Every
request follows the same path, which makes the middleware chain enforceable.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=mvc; the default example is a PHP MVC application behind
Apache/nginx.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=FRONT_CONTROLLER.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SINGLE_ENTRY_POINT; DESIGN_PATTERN=MIDDLEWARE_CHAIN.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-FLOW

WRITE INFO: request → rewrite → public entry point → bootstrap (session, errors,
autoload, config) → router → middleware chain → controller → service → view/response.

### SECTION 02-REWRITE

WRITE INFO: the web server rewrites non-file requests to the entry point. Static
assets are served directly; application routes never map to a PHP file other than the
entry point.

### SECTION 03-SECURITY

WRITE INFO: authentication, role checks, CSRF and rate limiting are middleware, not
per-controller copy-paste. A route that needs protection declares it in the chain.

### SECTION 04-CHECK

WRITE INFO: `mvc-front-controller-single` verifies the entry point and the rewrite.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the pattern holds when the entry point exists, the rewrite points to it and
the middleware chain is the only path to a controller.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
