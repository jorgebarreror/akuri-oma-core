---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: README
summary: >-
  en: Deterministic mechanism to audit a Next.js page's ENDPOINTS — every request
  declared in the page-spec reaches the page data layer.
---

# next-akuri-endpoints-page

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: audit the endpoints of a page: the `requests[].endpoint` declared in the
page-spec must reach the page data layer (`*.data.ts`), which is the sole backend contact.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SOLE_BACKEND_CONTACT; ARCH_PATTERN=DECLARED_EQUALS_BUILT.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=CONTRACT_FIRST.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: the mechanism locates the page and checks the endpoint contract against the
data layer. No spec or no data layer → nothing to drift.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the mechanism holds when `run-endpoints` returns PASS.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
