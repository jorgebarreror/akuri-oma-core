---
file: page-composition.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: PATTERN_PAGE_COMPOSITION
summary: The Next.js page composition — an orchestrator that owns a declared contract and
  a data layer, and composes dumb sections over the OMA container spine.
category: architecture
---

# PATTERN — page-composition (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the reusable shape of a page: orchestrator + contract + data layer + dumb
sections, rendered over the container spine.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=LOGIC_UI_DECOUPLING.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DECLARED_EQUALS_BUILT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-THE-SHAPE

WRITE INFO: the page is `<page>.tsx` (composition root) + `<page>.contract.ts` (state
seam) + `<page>.data.ts` (sole backend contact) + `sections/*` (dumb, props in / events
out). Guaranteed by the `next-page` ruleset and audited by `next-akuri-oma-page`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the pattern holds when `next-page` passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
