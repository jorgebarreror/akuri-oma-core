---
file: next-akuri-oma-page.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: HOW_TO_PAGE
summary: >-
  en: Deterministic mechanism to audit and fix an Akuri-OMA Next.js page or
  layout: the OMA container spine, the data/state boundary, the design contract and the
  spec drift — two independent areas, each with its own gate.
---

# next-akuri-oma-page

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Deterministic mechanism to audit and fix an Akuri-OMA **Next.js page or
layout**. A page owns its data layer and its sections; a layout owns the shell. The page
never fetches from the client: data flows through the page data layer (server fetch /
server actions / route handlers).

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next. App Router conventions: `page.tsx`, `layout.tsx`, `route.ts`.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SERVER_CLIENT_BOUNDARY; ARCH_PATTERN=NESTED_CONTAINERS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DECLARED_EQUALS_BUILT; DESIGN_PATTERN=OPT_IN_STYLING.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: the audit is split into TWO AREAS that never merge — a design finding never
lowers the architecture score and vice versa; each area has its own gate:

WRITE INFO: ÁREA A — STRUCTURE (page-shape, server/client boundary, spec drift).

WRITE INFO: ÁREA B — DESIGN (semantic tokens, component usage, no raw img) —
DATA-DRIVEN by the design contract `tools/ds.contract.json`.

WRITE INFO: tools are SINGLE-PURPOSE deterministic Python gates under `tools/`, EXIT
`0=PASS, 1=FAIL, 2=usage`. The runner `tools/04-run-gate/run-page.py` aggregates by
domain. The design contract `tools/ds.contract.json` holds tokens, the container chain,
forbidden layout tags and the image component.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: a page/layout is production-ready only when both gates report PASS (0 FAIL).

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
