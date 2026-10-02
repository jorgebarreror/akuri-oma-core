---
file: page-function-levels.md
doc-type: PATTERN
level: L3
area: A2
position: 5
title: PATTERN_PAGE_FUNCTION_LEVELS
summary: The five function levels (FL0–FL4) a page declares — none, read, local
  interaction, backend actions, processes — that decide the data/state files a page needs.
category: architecture
---

# PATTERN — page-function-levels (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the logic axis is DECLARED; it decides which logic files the page must have.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=DECLARED_COMPLEXITY.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=CONTRACT_FIRST.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-THE-SHAPE

WRITE INFO: FL0 none (static) · FL1 read (data layer) · FL2 local interaction (state) ·
FL3 backend actions (mutations via route handlers / server actions) · FL4 processes
(orchestrated multi-step flows).

```text
FL0 → no <page>.data.ts
FL1 → <page>.data.ts (GET)
FL2 → <page>.data.ts + use-<page>.ts
FL3 → + route.ts / server actions (POST/PUT/PATCH/DELETE)
FL4 → + a declared process module
```

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the pattern holds when `business-layer-structure` and the spec agree.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
