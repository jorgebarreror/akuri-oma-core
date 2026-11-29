---
file: next-akuri-ux-ui-page.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: HOW_TO_UX_UI
summary: >-
  en: Audit the UX/UI binding of a Next.js page — design-system components and the
  OMA container spine, never raw layout tags.
---

# next-akuri-ux-ui-page

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: verify that a page's look is built from the design system, over the OMA
container spine, with no raw layout tags.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=NESTED_CONTAINERS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=TOKEN_DRIVEN.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-THE-CHECK

WRITE INFO: the gate requires a `shared/design|ux` import and forbids raw layout tags.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

INVOKE --tool=run-uxui --page-root=${page-root}

IF result != PASS THEN STOP with REPORT=FAIL
ELSE CONTINUE

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
