---
file: next-page.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 1
title: RULESET_NEXT_PAGE
summary: >-
  The named selection of gates a Next.js page must satisfy to be valid. It is NOT
  a procedure: it only declares which rules (gates) apply.
technology: next
applies-to: page
rules: [next-component-filename-pascal-case, no-client-fetch-in-page, page-descriptor-declared, page-conformance-declared, business-layer-structure, state-contract-required, mock-switch-isolated, logic-no-design-import, page-container-single, container-kind-declared, area-role-named, ds-tokens-only, no-raw-img, client-component-directive, route-file-suffix]
---

# RULESET — next-page

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the named selection of gates that a Next.js page must satisfy to be valid. It
is composed BY REFERENCE and never mixes technologies.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next; APPLIES-TO=page.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=RULESET_AS_SELECTION (gates by reference).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMPOSE_BY_REFERENCE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-SELECTION

### SECTION 01-RULES

WRITE INFO: this ruleset selects, by reference, the gates:
  - `next-component-filename-pascal-case` — a JSX component file is PascalCase (React standard).
  - `no-client-fetch-in-page` — a client component never calls fetch() directly.
  - `page-descriptor-declared` — the page declares its descriptor.
  - `page-conformance-declared` — the built page matches its declared VL/FL.
  - `logic-no-design-import` — the logic layer never imports the design layer.
  - `business-layer-structure` — the page keeps a data layer (<page>.data.ts).
  - `state-contract-required` — the page declares a state contract.
  - `mock-switch-isolated` — the mock switch lives in one place.
  - `page-container-single` — exactly one container of kind "page".
  - `container-kind-declared` — every DsContainer declares its kind.
  - `area-role-named` — areas use a canonical role name.
  - `ds-tokens-only` — no raw colors; tokens only.
  - `no-raw-img` — images use next/image.
  - `client-component-directive` — hook-using `.tsx` declares `"use client"` first.
  - `route-file-suffix` — a file exporting HTTP handlers is `route.ts`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in the
barrel `barrel.yaml` and all belong to technology `next`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
