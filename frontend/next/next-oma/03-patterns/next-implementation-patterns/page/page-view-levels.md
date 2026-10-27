---
file: page-view-levels.md
doc-type: PATTERN
level: L3
area: A2
position: 4
title: PATTERN_PAGE_VIEW_LEVELS
summary: The four view levels (VL1–VL4) a page declares — single component, sections,
  per-size variants, config-driven — so a simple page is audited as simple.
category: architecture
---

# PATTERN — page-view-levels (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the experience axis is DECLARED, so a simple page is never over-built and a
complex page never under-built.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=DECLARED_COMPLEXITY.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DECLARED_EQUALS_BUILT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-THE-SHAPE

WRITE INFO: VL1 single component · VL2 sections · VL3 per-size variant components ·
VL4 config-driven. The level is declared (`viewLevel`) and the structure must match it.

```text
VL1 → app/orders/page.tsx
VL2 → app/orders/page.tsx + sections/*
VL3 → app/orders/page.tsx + variants/{desktop,mobile}.tsx
VL4 → app/orders/page.tsx + config/orders.config.ts
```

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the pattern holds when the declared level matches the built files (spec drift).

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
