---
file: page-section-layout.md
doc-type: RULE
level: L3
area: A2
position: 7
title: PAGE_SECTION_LAYOUT
summary: A page renders its body with the official shell ds-section-layout, drives it
  from the shared SectionLayoutService (register catalog + defaults) and passes a
  registry; reorder/toggle is the official designer, never a bespoke UI.
category: structure
scope: Angular page templates, integrators and page state.
gate: deterministic/check-page-section-layout.py
actions: create, audit, fix
---

# RULE — page-section-layout (Angular / Akuri-OMA page-body norm)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the descriptive norm lives in
`03-patterns/angular-implementation-patterns/page/page-section-layout.md`; THIS rule is
its ENFORCEABLE gate (shell ⇄ register ⇄ registry).

WRITE RULE: a page that renders its body with `ds-section-layout` MUST register its
catalog + default layout through `SectionLayoutService.register(...)` and pass a
`[registry]` to the shell; reorder/toggle is the official `ds-section-designer`. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular. The norm is OMA-wide; this states its Angular implementation.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SEAM_PORTS_AND_ADAPTERS; ARCH_PATTERN=SINGLE_SOURCE_OF_TRUTH.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: the body sections are NOT hardcoded — the page renders them with
`ds-section-layout`, whose layout comes from the SHARED `SectionLayoutService`. — MUST
WRITE RULE: the `ds-section-layout` tag carries a `[registry]` (`sectionId →
component`); the shell instantiates the mounts and never knows a page model. — MUST
WRITE RULE: the page `register()`s its `catalog` (placeable sections), its `integrators`
and `defaults` (desktop rows (+`blocks`) + mobile pages + `mobileStrategy`) — the layout
state has ONE owner, the active page id from `ThemeService.pageMetadata`. — MUST
WRITE RULE: reordering/visibility is done ONLY through `ds-section-designer`; a page
never builds its own reorder/drag UI. — MUST
WRITE RULE: unassigning a section HIDES it without deleting its declaration (the catalog
stays the single list of placeable sections). — SHOULD
WRITE RULE: desktop groups sections in BLOCKS (full-width containers of rows) and/or
loose ROWS; a col's width distributes the row's sections proportionally. — SHOULD
WRITE RULE: mobile declares `mobileStrategy` (`tabs` = like desktop, several sections per
tab; `menu` = one page at a time with a selection menu) and the shell honors it. — SHOULD
WRITE RULE: the catalog declares each section's on-page `titleKey` and `integrators`, so
the designer shows the translated title + internal id + integrator badge. — SHOULD

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-page-section-layout.py`. `--action=audit`
fails when a page uses `ds-section-layout` without a `[registry]` binding, or without a
`SectionLayoutService` `.register(` call in its directory.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the page directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
