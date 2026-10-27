---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: README
summary: >-
  en: Deterministic mechanism to audit and fix an Akuri-OMA Next.js page or layout.
---

# next-akuri-oma-page

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Deterministic mechanism to audit and fix an Akuri-OMA **Next.js page or
layout**. A layout is the shell (`layout.tsx`); the page fills it. The page owns its data
layer and its sections.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next. App Router: `page.tsx` · `layout.tsx` · `route.ts`.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SERVER_CLIENT_BOUNDARY.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DECLARED_EQUALS_BUILT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: the runnable procedure is `next-akuri-oma-page.md`. Every gate is a Python
checker under `tools/`, resolved via `tools/barrel.yaml`; the runner aggregates them.

## Pieces

| Piece | Path | Role |
|---|---|---|
| Method | `next-akuri-oma-page.md` | the runnable procedure |
| Locate | `tools/01-locate-page/check-locate-page.py` | the page exists |
| Structure (ÁREA A) | `tools/02-audit-architecture/*.py` | page-shape · no-client-fetch · section-architecture · state-business · functional-states · spec-drift |
| Design (ÁREA B) | `tools/03-audit-design/*.py` | semantic-tokens · no-raw-img · component-usage · no-hardcode |
| Runner | `tools/04-run-gate/run-page.py` | aggregate by domain |
| Contract | `tools/ds.contract.json` | tokens, chain, forbidden tags |
| ADL converter | `../../../tools/adl-to-structure.mjs` | derive the layout/section plan from an ADL sketch |

## Verify

WRITE INFO: a page/layout is production-ready only when both areas report PASS
(0 FAIL). The design area is DATA-DRIVEN from `tools/ds.contract.json`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
