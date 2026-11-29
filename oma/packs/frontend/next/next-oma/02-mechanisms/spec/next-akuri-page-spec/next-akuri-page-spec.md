---
file: next-akuri-page-spec.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: HOW_TO_SPECIFY_PAGE
summary: >-
  en: Canonical method to write a COMPLETE PAGE SPECIFICATION (a page-spec) for
  a Next.js page BEFORE it is built — the machine-checkable contract that the page
  constructor (next-akuri-oma-page) consumes and the next-page ruleset audits.
---

# How-to: specify a page (page-spec)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: every Next.js page MUST be specified BEFORE it is built, by a single
page-spec document that declares identity, classification (view level / function level),
structure (`ui`), logic (`data`/`state`/`models`), lifecycle (M1–M4), requests and
endpoints, models, error scenarios, the `descriptor` contract and the `@akuri-page`
block. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next. A page-spec is technology-scoped; it is never mixed with
another technology.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=APP_ROUTER_SEGMENTS; ARCH_PATTERN=SERVER_CLIENT_BOUNDARY.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DECLARED_EQUALS_BUILT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: a page-spec is the SEAM between the product analysis and the page
constructor. It is the only artifact that declares what the page IS, so the build and
the audit never infer. The machine-readable form is YAML (`<page>.spec.yaml`) validated
by `tools/check-page-spec.py`; the human form is the same content as Markdown.

WRITE RULE: the DESIGN half (`structure` and `descriptor.ui`) is derived from an ADL
sketch owned by `akuri-adl` — `node tools/adl-to-structure.mjs <page.adl>` — and never
hand-invented. The logic and lifecycle halves are authored here. — MUST

WRITE INFO: the two axes VL/FL are DECLARED, never inferred: `viewLevel` decides the
composition (VL1 single component, VL2 sections, VL3 per-size variants, VL4
config-driven) and `functionLevel` decides the data/state files (FL0 none … FL4
processes).

WRITE RULE: in Next.js the App Router governs the shape: the page lives at
`app/<segment>/page.tsx`, its shell at `app/<segment>/layout.tsx`, HTTP handlers at
`route.ts`, and the server/client boundary is explicit (`"use client"` only when
needed). — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

INVOKE --tool=check-page-spec --path=tools/check-page-spec.py

IF result != PASS THEN STOP with REPORT=FAIL
ELSE CONTINUE

WRITE INFO: the page-spec is complete when it declares identity, classification (VL/FL),
access, structure, logic, lifecycle M1–M4, requests, models, errors, the descriptor and
the `@akuri-page` block, and the checker returns PASS.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
