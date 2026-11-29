---
file: instance-conformance.md
doc-type: RULE
level: L3
area: A2
position: 1
title: INSTANCE_CONFORMANCE
summary: A Next.js instance follows the App Router shape — tsconfig.json plus an app/
  (or src/app/) directory.
category: instance
scope: a whole Next.js instance (repo); it does NOT govern page anatomy nor other technologies.
gate: deterministic/check-instance-conformance.py
actions: create, audit, fix
---

# RULE — instance-conformance (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a Next.js instance has the App Router shape. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next. This rule applies ONLY within Next.js.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=APP_ROUTER_CONVENTIONS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=CONVENTIONS_OVER_CONFIG.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: `tsconfig.json` present and an `app/` (or `src/app/`) directory — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-instance-conformance.py`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the instance root.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
