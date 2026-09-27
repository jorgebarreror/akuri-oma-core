---
file: ds-layout-modular.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: DS_LAYOUT_MODULAR
summary: A page is built MODULARLY, from the OUTSIDE IN: layout → page → containers → rows → sections →
category: ds-layout-modular
scope: the ds-layout-modular specification
---

# Rule — ds-layout-modular (page built outside-in)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A page is built MODULARLY, from the OUTSIDE IN: layout → page → containers → rows → sections →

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

WRITE INFO: > File: 03-project-specs/frontend/angular/02-design-system/rules/ds-layout-modular/ds-layout-modular.md
> Level: L4 (per-technology) · Gate: structure-checker (layout audit) · Kind: rule (boundary)

A page is built MODULARLY, from the OUTSIDE IN: layout → page → containers → rows → sections →
subsections (optional). The page composes design-system layout primitives and reusable
components; it never hardcodes its own visual structure. The integrator (page) decides the
POSITION of containers, rows and sections; the design system supplies the primitives.

- A page MUST be composed from the design-system layout primitives, in this fixed outside-in
  order: **layout** → **page** → **containers** (`header`, `body`, `footer`, `aside`) →
  **rows** → **sections** → **subsections** (optional, when the section has few elements). — MUST
- The design system MUST provide the layout primitives: layout, container (header/body/footer/
  aside), row, section, subsection. Each is a reusable, parametrizable primitive. — MUST
- The page (the integrator) MUST decide the position and ordering of containers, rows and
  sections; the primitives MUST NOT carry page-specific logic. — MUST
- Sections MUST render their content with the reusable design-system components (ds-tokens-only,
  ds-tokens-domain-files, design-system-consumption); a section MUST NOT reimplement a primitive
  the design system already provides. — MUST
- Subsections are OPTIONAL: a section with few elements does NOT need to split into subsections.
  — MUST
- A layout/container/row/section MUST be added to the design system as a primitive (via
  how-to-ds-layout) before a page uses it; never invented inline in a page. — MUST
- **Semantic roles in the layout** mirror the token roles: containers and sections use the
  `primary` / `secondary` / `accent` / `contrast` / `neutral` role names for their emphasis, never
  a literal color (`blue` / `gray` / `dark`). The surface a section sits on MUST be contrast-paired
  (ds-tokens-domain-files) so content is always readable. — MUST
- Exceptions are a methodology decision, never a per-page freedom. — MUST

## deterministic

Co-located `deterministic/check-ds-layout-modular.py`: verifies a page source composes only
design-system layout primitives (layout/container/row/section/subsection), in outside-in order,
and that no page invents its own structural element. Exit 0 PASS / 1 FAIL.

## probabilistic

Co-located `probabilistic/propose-ds-layout-modular.md`: proposes the rule (outside-in modular
composition keeps pages declarative, consistent and reusable).

## map

Audited by the `ds-layout-modular` rule gate during architecture → engineering → functionality.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
