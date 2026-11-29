---
file: route-file-suffix.md
doc-type: RULE
level: L3
area: A2
position: 2
title: ROUTE_FILE_SUFFIX
summary: In Next.js, a file exporting HTTP method handlers is named route.ts.
category: structure
scope: Next.js App Router route handlers.
gate: deterministic/check-route-file-suffix.py
actions: create, audit, fix
---

# RULE — route-file-suffix (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: in Next.js, a file exporting HTTP method handlers MUST be named `route.ts`. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next. This rule applies ONLY within Next.js.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=APP_ROUTER_CONVENTIONS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=CONVENTIONAL_SUFFIX.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: a file exporting `GET`/`POST`/`PUT`/`PATCH`/`DELETE`/`OPTIONS`/`HEAD` is named
`route.ts` (or `route.js`). — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-route-file-suffix.py`; `--action=audit` fails
on any file exporting an HTTP handler without the `route.ts` name.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the target.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
