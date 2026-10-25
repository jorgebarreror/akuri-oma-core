---
file: next-akuri-endpoints-page.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: HOW_TO_ENDPOINTS
summary: >-
  en: Audit the endpoints of a Next.js page — the declared requests reach the data
  layer, the sole backend contact.
---

# next-akuri-endpoints-page

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: verify that every endpoint the page-spec declares is actually used by the
page's data layer. Declared = built.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SOLE_BACKEND_CONTACT.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=CONTRACT_FIRST.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-THE-CHECK

WRITE INFO: the gate reads `requests[].endpoint` from `<page>.spec.yaml` and requires each
to appear in the page data layer (`*.data.ts`).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

INVOKE --tool=run-endpoints --page-root=${page-root}

IF result != PASS THEN STOP with REPORT=FAIL
ELSE CONTINUE

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
