---
file: next-akuri-oma-module.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: HOW_TO_MODULE
summary: >-
  en: Deterministic mechanism to audit a Next.js feature module (route segment):
  its reserved App Router file names and its shape.
---

# next-akuri-oma-module

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: audit the shape of a Next.js feature module before/with its pages: the
reserved App Router file names must be canonical (lowercase), and the pages live in their
segment. The deep anatomy of each page is delegated to `next-akuri-oma-page`.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=APP_ROUTER_SEGMENTS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=CONVENTIONS_OVER_CONFIG.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: the reserved files (`page.tsx`, `layout.tsx`, `route.ts`, `loading.tsx`,
`error.tsx`, `not-found.tsx`) are lowercase and case-sensitive; a near-miss is a
silent no-op in Next.js. The gate `check-reserved-names` fails it.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

INVOKE --tool=check-reserved-names --module-root=${module-root}

IF result != PASS THEN STOP with REPORT=FAIL
ELSE CONTINUE

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
