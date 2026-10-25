---
file: mvc-front-controller-single.md
doc-type: RULE
level: L4
area: A2
position: 1
title: RULE_MVC_FRONT_CONTROLLER_SINGLE
summary: The application exposes one public entry point and the web-server rewrite sends non-file requests to it.
category: structure
scope: the public entry point and rewrite rules.
gate: deterministic/check-mvc-front-controller-single.py
actions: create, audit, fix
basis: methodologies/general/architecture-patterns/structural/mvc.md
---

# RULE — mvc-front-controller-single

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: a single entry point centralizes bootstrap, security and routing and prevents direct controller execution.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=mvc (methodology); the default gate layout is a PHP MVC
repository, with directory overrides available.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=FRONT_CONTROLLER.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SINGLE_ENTRY_POINT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: the application MUST expose one front controller at `public/index.php` and the rewrite MUST send non-file requests to it. — MUST

### SECTION 02-THE-GATE

WRITE INFO: `deterministic/check-mvc-front-controller-single.py` verifies the entry point, the root or `public/` rewrite, and the absence of extra `index.php` entry points under `public/`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
