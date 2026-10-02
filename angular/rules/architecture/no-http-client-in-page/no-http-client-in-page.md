---
file: no-http-client-in-page.md
doc-type: RULE
level: L3
area: A2
position: 1
title: NO_HTTP_CLIENT_IN_PAGE
summary: An Angular page reaches the backend ONLY through the api-sdk port; it must
  not import HttpClient or make direct HTTP calls.
category: architecture
scope: Angular page components.
gate: deterministic/check-no-http-client-in-page.py
actions: create, audit, fix
---

# RULE — no-http-client-in-page (Angular)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: an Angular page MUST reach the backend only through the api-sdk port; it
MUST NOT import `HttpClient` or `@angular/common/http`. — MUST NOT

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular. This rule applies ONLY within Angular.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=API_SDK_AS_SOLE_EGRESS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: no `HttpClient` and no `@angular/common/http` import inside a page. — MUST NOT

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-no-http-client-in-page.py`. `--action=audit`
fails on any offending page file; create/fix report the offending files as guidance
(a page must be rewritten to use the api-sdk).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the page directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
