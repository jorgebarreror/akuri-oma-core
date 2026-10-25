---
file: angular-page.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 1
title: RULESET_ANGULAR_PAGE
summary: >-
  The named selection of gates an Angular page must satisfy to be valid.
  It is NOT a procedure: it only declares which rules (gates) apply.
technology: angular
applies-to: page
rules: [component-filename-kebab-case, no-http-client-in-page, page-descriptor-declared, logic-no-design-import, business-layer-structure, state-contract-required, mock-switch-isolated, page-container-single, container-kind-declared, area-role-named, page-composition, page-section-layout, page-architecture-declared, page-conformance-declared, ds-tokens-only, no-raw-img]
---

# RULESET — angular-page

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the named selection of gates that an artifact of kind `page` must satisfy
to be valid in Angular. It is composed BY REFERENCE and never mixes technologies.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-SELECTION

### SECTION 01-RULES

WRITE INFO: this ruleset selects, by reference, the gates:
  - `component-filename-kebab-case` — Angular *.ts basenames are kebab-case.
  - `no-http-client-in-page` — a page reaches the backend only through the api-sdk.
  - `page-descriptor-declared` — the page declares its single descriptor.
  - `logic-no-design-import` — the logic layer does not import the design layer.
  - `business-layer-structure` — the logic layer uses canonical folders and suffixes.
  - `state-contract-required` — a state service has its state contract.
  - `mock-switch-isolated` — the fake-data switch lives only in the data layer.
  - `page-container-single` — exactly one page container (`kind="page"`).
  - `container-kind-declared` — every `ds-container` declares a canonical kind (no exceptions).
  - `area-role-named` — every area is named by its shell role (header|aside|body|footer).
  - `page-section-layout` — a page renders its body with `ds-section-layout`, drives it from `SectionLayoutService` (register + `[registry]`) and reorders via `ds-section-designer`.
  - `page-architecture-declared` — the orchestrator declares the page architecture in comments (`@akuri-page`).
  - `page-conformance-declared` — the built page is audited against its own declaration (declared = built).
  - `ds-tokens-only` — no literal visual value; everything is a token.
  - `no-raw-img` — images use `ngSrc` + `alt` (optimized, accessible).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in the
barrel `barrel.yaml` and all belong to technology `angular`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
