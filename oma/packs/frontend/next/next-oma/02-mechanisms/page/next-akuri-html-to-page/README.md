---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: README
summary: >-
  en: Deterministic mechanism to convert an approved HTML page into an Akuri-OMA
  Next.js page — ingest the origin, emit the integration plan, build, gate.
---

# next-akuri-html-to-page

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: convert an APPROVED HTML page into an Akuri-OMA Next.js page. It does not
redesign: it normalizes, structures and translates to the OMA model.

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

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: the flow is: ingest the origin HTML → analyze (sections, design system, data)
→ emit `docs/proposal/integration.plan.json` → build the page → run the page gate.

## Pieces

| Piece | Path | Role |
|---|---|---|
| Method (how-to) | `how-to/cross-cutting/how-to-html-to-page/how-to-html-to-page.md` | the recipe |
| Input | `tools/01-locate-input/check-input.py` | the origin HTML exists |
| Proposal | `tools/02-audit/check-proposal.py` | the integration plan declares sections |
| Runner | `tools/03-run-gate/run-html-to-page.py` | aggregate |

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the conversion holds when `run-html-to-page` returns PASS.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
