---
file: how-to-specify-page.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: HOW_TO_SPECIFY_PAGE_RECIPE
summary: >-
  en: The recipe to scaffold and fill a Next.js page-spec (S1–S5): copy the
  template, derive the design half from ADL, declare identity/logic/lifecycle,
  validate with the gate.
---

# How-to: specify a page — the recipe

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the deterministic recipe to produce a validated Next.js page-spec before any
code is written.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=DECLARED_EQUALS_BUILT.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=ONE_SPEC_PER_PAGE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-THE-RECIPE

WRITE INFO: S1 — scaffold: `python3 tools/build-page-spec.py --path <page>.spec.yaml
--slug <page>` copies the template.

WRITE INFO: S2 — derive the design half: `node ../../../tools/adl-to-structure.mjs
<page.adl>` and paste `structure` and `descriptor.ui`. Never hand-invent the structure.

WRITE INFO: S3 — declare identity, access, classification (VL/FL), logic, lifecycle
(M1–M4), requests, models and error scenarios. Every field the page needs is declared.

WRITE INFO: S4 — validate: `python3 tools/check-page-spec.py --path <page>.spec.yaml`.

WRITE INFO: S5 — hand the validated spec to the page constructor (`next-akuri-oma-page`).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the recipe holds when `check-page-spec.py` returns PASS on the produced spec.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
