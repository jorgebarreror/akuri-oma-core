---
file: how-to-html-to-page.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: HOW_TO_HTML_TO_PAGE_RECIPE
summary: >-
  en: The recipe to convert an approved HTML into a Next.js OMA page (S1–S5):
  ingest, analyze, propose, build, gate.
---

# How-to: HTML → page (recipe)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the deterministic recipe to turn an approved HTML page into a Next.js OMA page.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CONVERT_THEN_MODIFY.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DECLARED_EQUALS_BUILT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-THE-RECIPE

WRITE INFO: S1 place the origin at `docs/originals/index.html`.

WRITE INFO: S2 map the HTML to sections and the design-system binding.

WRITE INFO: S3 write `docs/proposal/integration.plan.json` (sections + data + theme).

WRITE INFO: S4 build the page colocated (`page.tsx`, `sections/`, `*.data.ts`).

WRITE INFO: S5 run `check-input`, `check-proposal` and then the page gate.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the recipe holds when `run-html-to-page` returns PASS.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
