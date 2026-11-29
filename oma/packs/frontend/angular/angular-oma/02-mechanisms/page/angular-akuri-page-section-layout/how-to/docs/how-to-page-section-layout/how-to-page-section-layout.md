---
file: how-to-page-section-layout.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: HOW_TO_PAGE_SECTION_LAYOUT
summary: >-
  en: Recipe to give a page the OFFICIAL section-layout tool — register the
  catalog + defaults, render the body with ds-section-layout and expose
  ds-section-designer. es: Receta para dar a una página la herramienta oficial de
  section-layout.
---

# How-to: give a page the section-layout tool

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: make a page's BODY sections positionable and visible/hidden with the
ONE official tool, without a bespoke reorder UI and without hardcoding the body. es:
hacer que las secciones del cuerpo de una página sean posicionables y visibles/ocultas
con la herramienta oficial, sin UI propia ni cuerpo hardcodeado.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SEAM_PORTS_AND_ADAPTERS; ARCH_PATTERN=SINGLE_SOURCE_OF_TRUTH.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH.

## CHAPTER 3: THE-HOW-TO

### SECTION 01-STEPS

WRITE RULE: STEP 1 — declare the page (`ThemeService.pageMetadata`) with its `page`
id: that id is what `SectionLayoutService` keys on, so the shell and the designer
resolve the SAME layout. — MUST
WRITE RULE: STEP 2 — in the page state, `inject(SectionLayoutService)` and
`register('<pageId>', { catalog, defaults, integrators })`: `catalog` maps `sectionId →
{ label, titleKey?, integrators?, defaultWidth }` (the placeable sections + the i18n key
of each one's on-page title), `integrators` are the page's integrators (e.g.
`['universal']`), and `defaults` is a `SectionLayoutPreference` (`desktop`: rows
(+`blocks`)→cols→sections; `mobile`: pages→sections; `mobileStrategy`). — MUST
WRITE RULE: STEP 3 — create one MOUNT per section: a tiny standalone component that
`inject`s the page state and renders the DUMB section with its inputs/outputs bound; the
mount is what the shell instantiates, so the shell stays generic. — MUST
WRITE RULE: STEP 4 — build the page `registry` (`Record<string, Type>`: `sectionId →
mount`) in the integrator and render the body with
`<ds-section-layout [registry]="registry" [only]="activeTabSections()"
[mobileActive]="…" />`; the body is NO LONGER hardcoded (the layout is the single
source). — MUST
WRITE RULE: STEP 5 — add `<ds-section-designer />` and a header control that calls
`SectionLayoutService.toggleSidebox()`; the designer is the ONLY reorder/toggle UI. — MUST
WRITE RULE: STEP 6 — MOBILE: declare `mobileStrategy`; `tabs` renders the mobile pages
(driven by `[mobileActive]`, like desktop) and `menu` renders a selection menu + one page
at a time (hide the page tabs below `md`). — SHOULD
WRITE RULE: STEP 7 — BLOCKS & TABS: group the desktop into BLOCKS (full-width containers
of rows) and/or loose rows (`+ block`/`+ row` in the designer); the page may drive TABS by
passing `[only]` (each tab = a set of section ids). — SHOULD
WRITE RULE: STEP 8 — verify with the gate `page-section-layout` plus the page gates
(`page-composition`, `ds-tokens-only`) and `ng build`; a step is done only when they
pass. — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the recipe holds when the gate `page-section-layout` returns exit 0 over
the page directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
