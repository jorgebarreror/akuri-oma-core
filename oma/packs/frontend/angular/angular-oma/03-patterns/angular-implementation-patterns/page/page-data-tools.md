---
file: page-data-tools.md
doc-type: PATTERN
level: L3
area: A2
position: 11
title: PAGE_DATA_TOOLS
summary: >-
  en: The dev-only Data Tools — a page announces its data logic (identity,
  models, endpoints, working memory, flow) through the DATA_TOOLS_SERVICE seam; the
  FAB shows it in a modal and a generator persists a derived `docs/data-tools/` index.
  es: Las Data Tools (solo-dev) — la página anuncia su lógica de datos por el seam
  DATA_TOOLS_SERVICE; el FAB la muestra en un modal y un generator persiste un índice.
category: page
---

# PAGE_DATA_TOOLS — understand a page's data logic (dev-only)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: while a page is built and adjusted, its DATA logic must be legible from
one place: which models (mock vs api-sdk), which endpoints, whether initial-load and
working data are separated, and the data flow. es: la lógica de datos de la página debe
ser legible desde un solo sitio durante su construcción.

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

WRITE INFO: > Level L3 · Governs `.../pages/<page>/business` + `.../docs/data-tools/` ·
Type: dev-tooling pattern (never shipped as product)

WRITE INFO: en: Data Tools are DEV-ONLY. They exist while the page is created and
adjusted; once the page is CERTIFIED the mock and most of these tools lose value and
are NOT available in production (the FAB is dev-only; the mock is dropped). es: las Data
Tools son solo para desarrollo; al certificar, el mock y el tooling dejan de tener valor.

### SECTION 02-THE-SEAM

WRITE INFO: the page announces its data logic through the OPTIONAL seam
`DATA_TOOLS_SERVICE` (`IDataToolsService`), like `DATA_SOURCE_SERVICE`: the app
provides it, the page registers, the design tools read. The design system never
assumes a backend nor a page model.

WRITE RULE: `register(pair)` — a `DataPair { id, label, mock, loadApi }`, where
`loadApi` hits the api-sdk; the SAME model on both sides. — MUST
WRITE RULE: `registerManifest(manifest)` — a `DataManifest` with the page's identity,
models, endpoints, working memory and flow. — MUST
WRITE RULE: `verify(id)` — loads the REAL api-sdk value and compares its shape (keys)
with the LOCAL mock, reporting `missingInMock` / `missingInApi`; identical models are
the invariant (mock ⇄ api-sdk). — MUST

### SECTION 03-THE-MANIFEST

WRITE INFO: `DataManifest` = identity (`id`, `label`, `module`, `route`, `layout`,
`maturity`, `sections[]`, `integrators[]`) + `models[]` (`name`, `fields`, `source`:
mock|api|both) + `endpoints[]` (`method`, `path`, `service`, `purpose`) +
`workingMemory` (`initialLoad`, `workingData`, `separated`, `interactive`) + `flow[]`
(`from`, `to`, `label`).

WRITE INFO: the CURRENT PAGE identifies itself via `ThemeService.pageMetadata`
(`page`, `module`, `route`, `layout`); the Data Tools auto-select the matching manifest.

### SECTION 04-THE-ARTIFACT

WRITE INFO: the manifest is PERSISTED per page as
`.../pages/<page>/docs/data-tools/manifest.json` (the DECLARED source); `index.json`
is DERIVED: the page's structural snapshot + the app aggregate
`src/app/docs/data-tools/index.json`.

WRITE INFO: the generator is `tools/data-tools-index.js` (`--app=<app>|all`): it scans
every `docs/data-tools/manifest.json`, validates it and writes the page `index.json`
plus the app aggregate (id, label, module, route, layout, maturity, counts, mock, real).

WRITE RULE: the manifest is the SINGLE DECLARED SOURCE — the app IMPORTS
`docs/data-tools/manifest.json` (`resolveJsonModule`) and registers it; only `index.json`
is generated. — MUST
WRITE RULE: derived = automatic (the generator); declared = manifest (working memory,
flow, maturity) — never duplicated by hand. — MUST
WRITE RULE: the runtime (`DataToolsService`) and the artifact share the SAME shape
(`DataManifest`): no drift. — MUST

### SECTION 05-THE-UI

WRITE INFO: the FAB (dev) exposes ONE button (below GLOBALS) that opens a MODAL window
with tabs: INFO (module, page, route, layout, maturity, sections, integrators, mock,
real), MODELS, ENDPOINTS, WORKING MEMORY, FLOW and VERIFY (mock ⇄ api). The modal names
the page (module / page) and is not a product surface.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the pattern holds when the Data Tools show the page's identity + data logic
and the verifier reports whether mock and api-sdk agree; after certification the mock
and the dev tooling are removed.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
