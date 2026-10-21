---
file: no-client-fetch-in-page.md
doc-type: RULE
level: L3
area: A2
position: 1
title: NO_CLIENT_FETCH_IN_PAGE
summary: In Next.js, a client component never calls fetch() directly; data flows through
  the page data layer (server fetch / server actions / route handlers).
category: architecture
scope: Next.js pages and their client components; it does NOT govern the data layer nor other technologies.
gate: deterministic/check-no-client-fetch-in-page.py
actions: create, audit, fix
---

# RULE — no-client-fetch-in-page (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: the server/client boundary is explicit; the client never reaches the network. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next. This rule applies ONLY within Next.js.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SERVER_CLIENT_BOUNDARY.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SOLE_BACKEND_CONTACT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: a `"use client"` component MUST NOT call `fetch(` directly — MUST NOT

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-no-client-fetch-in-page.py`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the page directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
