---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: README
summary: >-
  en: Deterministic mechanism to audit the UX/UI of a Next.js page — the page binds
  the design system and uses no raw layout tags.
---

# next-akuri-ux-ui-page

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: audit a page's UX/UI binding: it composes the design system (at least one
`shared/design|ux` component) and never uses raw layout tags.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=NESTED_CONTAINERS; ARCH_PATTERN=OPT_IN_STYLING.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=TOKEN_DRIVEN.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: the gate requires a design-system binding and forbids
`<main>/<section>/<aside>/<article>` in the page.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the mechanism holds when `run-uxui` returns PASS.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
