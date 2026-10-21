---
file: 04-pages.md
doc-type: PRINCIPLES
level: L3
area: A2
position: 5
title: PRINCIPLE_PAGES
summary: What a Next.js page is — a composition owning its data and its sections, split
  into a declared contract (state seam) and a data layer, with two declared complexity
  axes (FL × VL) and an opt-in design system.
---

# 04 — Pages

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: what a page IS, why it is split, and how it is built and audited.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=LOGIC_UI_DECOUPLING; ARCH_PATTERN=NESTED_CONTAINERS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DECLARED_EQUALS_BUILT; DESIGN_PATTERN=OPT_IN_STYLING.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: a page is a composition (`<page>.tsx`) that owns its data and its sections.
Two layers never import each other, united by the contract:

  - the LOGIC layer — `<page>.contract.ts` (seam) + `<page>.data.ts` (sole backend
    contact) + optional `<page>.mock.ts` + types;
  - the VIEW layer — the orchestrator composes `sections/`; sections are dumb (props in,
    events out) and never load data.

WRITE INFO: two independent axes are DECLARED: `functionLevel` (FL0…FL4) and `viewLevel`
(VL1 single component · VL2 sections · VL3 per-size variants · VL4 config-driven).

WRITE INFO: the structural spine comes from the ADL sketch: `page → area → row|block →
section → subsection → content`, rendered with the design-system container (`DsContainer`
with `kind`). The design is described in ADL (owned by `akuri-adl`), never hand-invented.

WRITE RULE: a page is production-ready only when the `next-page` ruleset passes
(0 FAIL). — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the principle holds when `next-akuri-oma-page` reports PASS on both areas.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
