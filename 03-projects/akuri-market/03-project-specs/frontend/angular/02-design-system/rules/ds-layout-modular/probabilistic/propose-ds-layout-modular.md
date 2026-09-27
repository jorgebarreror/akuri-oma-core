---
file: propose-ds-layout-modular.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE_DS_LAYOUT_MODULAR
summary: Propose a rule: a page is built MODULARLY, from the OUTSIDE IN, composing design-system layout
category: probabilistic
scope: the probabilistic specification
---

# Proposer — ds-layout-modular

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Propose a rule: a page is built MODULARLY, from the OUTSIDE IN, composing design-system layout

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

WRITE INFO: Propose a rule: a page is built MODULARLY, from the OUTSIDE IN, composing design-system layout
primitives; the page (integrator) decides the POSITION of containers, rows and sections:

- Outside-in order: layout → page → containers (header/body/footer/aside) → rows → sections →
  subsections (optional).
- The design system provides the primitives: layout, container, row, section, subsection — each
  reusable and parametrizable, never carrying page logic.
- Sections render with the reusable components; a section never reimplements a primitive.
- Subsections are optional (few elements → no split).
- A new primitive is added to the design system first (how-to-ds-layout), never invented inline.
- Layout roles mirror the token roles: primary/secondary/accent/contrast/neutral, never a literal
  color; surfaces are contrast-paired (ds-tokens-domain-files).

Why: outside-in modular composition keeps pages declarative, consistent and reusable, and keeps
the look & feel in the design system. The rule MUST contain a `> File:` header, a MUST statement,
its canonical keyword (ds-layout-modular/layout/container/row/section), its gate
(structure-checker, audit), and NO placeholders. Gate:
`deterministic/check-ds-layout-modular.py <rule.md>` exit 0 PASS / 1 FAIL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
