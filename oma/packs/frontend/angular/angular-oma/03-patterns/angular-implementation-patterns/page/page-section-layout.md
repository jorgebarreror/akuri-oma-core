---
file: page-section-layout.md
doc-type: PATTERN
level: L3
area: A2
position: 13
title: PAGE_SECTION_LAYOUT
summary: >-
  en: Every page manages its BODY sections (position + visibility) with ONE
  official tool — the page register()s a catalog + integrators + default layout in
  SectionLayoutService, the shell ds-section-layout renders it (blocks + rows/cols on
  desktop, tabs or a menu on mobile) and the designer ds-section-designer reorders/
  toggles it. es: Cada página gestiona sus secciones de cuerpo (posición + visibilidad)
  con UNA herramienta oficial — la página registra catálogo + layout, el shell lo pinta
  y el designer lo reordena.
category: page
---

# PAGE_SECTION_LAYOUT — manage a page's body sections (official tool)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: a page's BODY is a set of sections that must be POSITIONABLE and
VISIBLE/HIDDEN without recompiling — during construction and in production; grouped in
BLOCKS and/or ROWS on desktop, and rendered on mobile either like desktop (tabs) or one
page at a time with a menu. That power must be ONE tool shared by every page (not a
bespoke reorder UI per page). es: el cuerpo de una página es un conjunto de secciones
posicionables y visibles/ocultas sin recompilar, agrupadas en bloques/rows, y en móvil
en tabs o de a una con un menú; ese poder debe ser UNA herramienta compartida.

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

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > Level L3 · Governs `.../pages/<page>/` (body) + the DS
`shared/design/system` (service) + `shared/ux` (shell + designer) · Type: page pattern

### SECTION 02-THE-SERVICE

WRITE INFO: the state lives in ONE ROOT service, `SectionLayoutService`
(`shared/design/system`), keyed by the ACTIVE page
(`ThemeService.pageMetadata().page`): the SAME service serves every page, so a page
gets the tool by `register()`ing, never by owning a service.

WRITE RULE: `register(pageId, { catalog, defaults, integrators })` — the page declares
WHAT it can place (`catalog`: `sectionId → { label, titleKey?, integrators?, defaultWidth }`),
its `integrators` (e.g. `['universal']` or `['universal','mobile']`) and HOW it starts
(`defaults`: `desktop` rows (+`blocks`) + `mobile` pages + `mobileStrategy`). — MUST
WRITE RULE: the layout is PERSISTED per page (`localStorage`, key
`inv_section_layout_<pageId>`); declared (defaults) ⇄ stored (preference) never drift. — MUST
WRITE RULE: a STRUCTURAL change bumps `defaults.version` → the stored layout resets to the
new defaults; at the SAME version the stored layout is kept and any catalog section NEVER
known before (tracked by `known[]`) is placed ONCE from the defaults — WITHOUT re-adding
sections the user may have hidden. — MUST
WRITE RULE: the service unifies the former variants — there is NO second layout service;
a page never provides its own. — MUST

WRITE INFO: the former variants were REMOVED (`UxDashboardLayoutService` + its shell/
designer) or reduced to a deprecated ADAPTER: `DashboardLayoutService`
(`shared/core`) owns no state and delegates to `SectionLayoutService`, kept only until
the two buyer pages adopt the tool (see `angular-akuri-page-section-layout`). New pages
never use the adapter.

### SECTION 03-THE-MODEL

WRITE INFO: `desktop` = `rows[]`; a row has `cols[]` → `sections[]` (ids) and an OPTIONAL
`blockId`. A `block` (`blocks[]`, `{ id, label }`) is a full-width CONTAINER that groups
rows; a row with no `blockId` is a loose full-width row. A `col` carries a width from the
fixed set `SECTION_COL_WIDTHS` (`flex-1`, `w-64`, `w-80`, `w-96`,
`col-span-3|4|5|8|12`) → the sections distribute proportionally inside the row.

WRITE INFO: `mobile` = `pages[]` → `sections[]`, and `mobileStrategy: 'tabs' | 'menu'`
(default `tabs`). Ops: block (`addBlock/removeBlock/renameBlock/assignRowToBlock/
addRowInBlock`), row (`addRow/removeRow/moveRow/addColumn/removeColumn/setColumnWidth`),
section (`assignSection/insertInColumn/removeSectionFromCol/unassignSection/reorderInCol/
setColumnSections/moveToColumn`), mobile (`addPage/removePage/movePage/updatePageLabel/
assignSectionToPage/removeSectionFromPage/setPageSections/moveToPage/mobileStrategy/
setMobileStrategy`), plus `resetToDefault`/`forceLayout`.

### SECTION 04-THE-SHELL

WRITE INFO: `ds-section-layout` is the RENDERER (`shared/ux`). It reads the active page's
layout and renders desktop as NODES: a **block** (a `ds-container kind="block"` with its
title + its rows) or a loose **row** (a CSS grid whose tracks come from the column
widths) → cols → sections. The page passes a `[registry]` (`sectionId → Component`), and
optionally `[only]` (a TAB filter: only these section ids render, empty rows/cols/pages
are dropped) and `[mobileActive]`.

WRITE RULE: mobile respects `mobileStrategy` — `tabs` renders the `mobile` pages (the
page's tab bar drives `mobileActive`); `menu` renders a selection `<select>` + ONE page at
a time (the page's tabs should then be hidden below `md`). — MUST
WRITE RULE: the page's MOUNTS bind the dumb sections to the page state (inputs/outputs),
so the shell stays GENERIC (`sectionId → component`); the shell never knows a model. — MUST
WRITE RULE: only ASSIGNED sections render; unassigning a section HIDES it without
deleting its declaration. — MUST

### SECTION 05-THE-DESIGNER

WRITE INFO: `ds-section-designer` is the ONLY reorder/toggle UI (`shared/ux`): a sidebox
(`width: 24rem`, `max-width: 95vw`; platform desktop|mobile) that shows:
- **Integrators (N)** as chips;
- the **CATALOG** (a COLLAPSIBLE block): each section shows its ON-PAGE TITLE (translated
  from `titleKey`) + below its internal `id` + its integrator badge; grouped by integrator
  when there is more than one;
- the **desktop structure**: collapsible **BLOCKS** (name + row count + their rows) then
  loose **ROWS**; each ROW card has its controls on the RIGHT (aligned with the column
  width selectors) and each COLUMN shows its section chips on the LEFT + `+ section`
  (add) / ✕ (remove column) on the right; `+ block` and `+ row` at the bottom;
- the **mobile** structure: the **strategy** (`Tabs · like desktop` / `Menu · one at a
  time`) + the pages (move/rename/add/remove), plus `resetToDefault`.

WRITE RULE: the designer uses the SAME design-mode palette as the FAB/inspector to label
the levels — `--ds-designmode-level-block` / `-row` / `-section` (borders, surfaces,
tags) — so the panel maps 1:1 with the page. — SHOULD
WRITE RULE: a page NEVER builds its own reorder/drag UI; it opens the official designer
(`SectionLayoutService.toggleSidebox()`). — MUST

### SECTION 06-THE-PAGE-TABS

WRITE INFO: a page MAY group its body into TABS (`ds-tabs` on top of the body). Each tab
maps to a set of section ids passed as the shell's `[only]`; the default layout groups the
desktop rows per tab (and, for `tabs` mobile, the `mobile` pages mirror the tabs), so
filtering by a tab yields exactly that tab's content. Adding a group = one entry in the
page's `tabs` array.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the pattern holds when the page renders `ds-section-layout` with a
`[registry]`, registers its catalog + integrators + defaults through
`SectionLayoutService.register`, and opens `ds-section-designer`; the gate
`page-section-layout` verifies the shell ⇄ register ⇄ registry coupling.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
