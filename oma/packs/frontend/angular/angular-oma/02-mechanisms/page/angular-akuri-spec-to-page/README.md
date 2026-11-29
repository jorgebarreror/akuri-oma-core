---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: README
summary: >-
  en: Deterministic mechanism to BUILD a complete, functional Angular page from
  a pages-plan page-spec (spec.md + adl + data), pegged to the backend and gated.
---

# angular-akuri-spec-to-page

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: the constructor that turns a page specification into a real Angular
page: orchestrator (with `pageMetadata.set` + `@akuri-page`), business/{contracts,
state,data,models}, sections, integrator, i18n, docs/info and route wiring — using the
real design-system components.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: see the technology sections of this repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: en: INPUTS — `<page>.spec.md` (identity · VL/FL · descriptor · endpoints ·
models), `<page>.adl` (structure), `<page>.data.yaml` (binds). OUTPUTS — the canonical
page anatomy under `<modules-root>/<module>/pages/<page>/` + the routes entry.

| Piece | Path |
|---|---|
| Build (how-to) | `how-to/spec-to-page/tools/../` → `tools/build-page-from-spec.js` |
| use→ds map | `tools/use-map.json` |
| Engine mechanism | `mechanism.pseudo` + `barrel.yaml` |

## How to run

WRITE INFO: `node tools/build-page-from-spec.js --spec <page>.spec.md --adl <page>.adl
--layout-adl <layout>.adl --data <page>.data.yaml --modules-root <app>/src/app/modules`.

## Verified by

WRITE INFO: the pack's `angular-page` ruleset (structure + design) reports 0 FAIL /
0 WARN on the generated page.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
