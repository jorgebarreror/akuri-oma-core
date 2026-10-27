---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: README
summary: >-
  en: How-to to give a page the OFFICIAL section-layout tool — register its
  catalog + defaults, render the body with ds-section-layout and expose
  ds-section-designer. es: Guía para dar a una página la herramienta oficial de
  section-layout.
---

# angular-akuri-page-section-layout

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: How-to to make a page's BODY sections positionable and visible/hidden
with the ONE official tool: `register()` the catalog + default layout in
`SectionLayoutService`, render the body with `ds-section-layout` and expose
`ds-section-designer`. es: hacer que las secciones del cuerpo de una página sean
posicionables y visibles/ocultas con la herramienta oficial.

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

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: en: the body of a page stops being hardcoded: the state `register()`s a
catalog + defaults, a MOUNT binds each dumb section to the state (the page's
`registry`), `ds-section-layout` renders the active layout and `ds-section-designer`
reorders/toggles it. The pattern is `03-patterns/.../page/page-section-layout.md`; the
gate is `rules/structure/page-section-layout`. es: el cuerpo deja de estar hardcodeado.

| es: el estado registra catálogo + defaults; un MOUNT enlaza cada sección dumb al
estado (registry de la página); el shell pinta el layout y el designer lo reordena.

## Steps

1. In the page state, `inject(SectionLayoutService)` and
   `register('<pageId>', { catalog, defaults })` — `catalog` = `sectionId → { label,
   defaultWidth }`; `defaults` = `desktop` rows/cols + `mobile` pages.
2. Create the MOUNTS (one tiny component per section) that inject the page state and
   bind the dumb section's inputs/outputs; build the page `registry`
   (`Record<sectionId, Type>`).
3. Replace the hardcoded body with `<ds-section-layout [registry] [mobileActive] />`
   inside `area(body)`.
4. Add `<ds-section-designer />` and a header button that opens the sidebox
   (`layout.toggleSidebox()`).
5. On mobile, feed `[mobileActive]` from the section-menu selection (one page at a time).

## Verify

en: a page is done when `ds-section-layout` carries `[registry]`, the page registers
its catalog + defaults, the designer opens, and the gates
(`page-section-layout`, `page-composition`, `ds-tokens-only`) pass + `ng build` is green.

| es: un paso está hecho cuando los gates pasan y `ng build` está verde.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the recipe holds when the gate `page-section-layout` returns exit 0 over
the page directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
