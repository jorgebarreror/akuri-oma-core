---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: README
summary: >-
  en: Deterministic mechanism to audit a Next.js feature module (route segment) —
  its shape and its reserved App Router file names.
---

# next-akuri-oma-module

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Deterministic mechanism to audit the SHAPE of a Next.js feature module
(the route segment under `app/`). The DEEP anatomy of each page is delegated to
`next-akuri-oma-page`.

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

WRITE INFO: the module holds the reserved App Router files (`page.tsx`, `layout.tsx`,
`route.ts`, boundaries), the colocated per-page folders, and the shared exports.

## Pieces

| Piece | Path | Role |
|---|---|---|
| 01 support | `tools/01-audit-support/*.py` | path-exists · not-empty |
| 01 shape | `tools/01-audit-shape/check-reserved-names.py` | reserved App Router files are exactly lowercase |
| 02 segment | `tools/02-audit-segment/check-segment-shape.py` | features over types; no loose files at the root |
| 02 routes | `tools/02-audit-routes/*.py` | route-files · naming-consistency |
| 03 pages | `tools/03-audit-pages/*.py` | pages-wired · page-anatomy |
| 04 shared | `tools/04-audit-shared/*.py` | no-escape-imports · shared-barrel |
| 05 layouts | `tools/05-audit-layouts/*.py` | layout-embedding · layout-no-data |
| 06 docs | `tools/06-audit-docs/*.py` | readme · info-canonical |
| 08 unit-tests | `tools/08-run-unit-tests/check-test-runner.py` | a test script exists |
| Runner | `tools/07-run-final-gate/run-final-gate.py` | aggregate every family |

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the mechanism holds when `run-module-gate` returns PASS.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
