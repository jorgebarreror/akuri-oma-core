---
file: no-direct-browser-apis.md
doc-type: RULE
level: L3
area: A2
position: 1
title: NO_DIRECT_BROWSER_APIS
summary: In Next.js, a server component never touches a browser API (window, document,
  localStorage, sessionStorage, navigator); such access lives in a client component.
category: app
scope: Next.js components; it does NOT govern the data layer nor other technologies.
gate: deterministic/check-no-direct-browser-apis.py
actions: create, audit, fix
---

# RULE — no-direct-browser-apis (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: browser globals stay out of server components. — MUST NOT

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next. This rule applies ONLY within Next.js.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SERVER_CLIENT_BOUNDARY.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SSR_SAFE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: a component without `"use client"` MUST NOT reference `window`, `document`,
`localStorage`, `sessionStorage` or `navigator` — MUST NOT

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-no-direct-browser-apis.py`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the target.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
