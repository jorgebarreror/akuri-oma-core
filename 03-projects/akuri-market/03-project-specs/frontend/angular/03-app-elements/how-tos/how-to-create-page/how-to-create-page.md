---
file: how-to-create-page.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_CREATE_PAGE
summary: Produce the canonical page skeleton from a chosen **page architecture template** — the OMA page
---

# How-To — Create Page (architecture / skeleton, OMA page contract)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Produce the canonical page skeleton from a chosen **page architecture template** — the OMA page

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

WRITE INFO: > File: 03-project-specs/frontend/angular/03-app-elements/how-tos/how-to-create-page/how-to-create-page.md
> Constructs: the `src/modules/<module>/pages/<module>-<page>/` SKELETON for a page, from a
> **page architecture template**. The module that owns the page and the page itself are
> EXPLICITLY requested by the orchestrator (`--module` + `--page` + `--template` — all THREE
> REQUIRED, non-negotiable; a page is never created without them). A page is the
> ORCHESTRATOR that provides the page state, declares its metadata, and renders a UNIVERSAL
> INTEGRATOR; the integrator composes the layout from DUMB SECTIONS (independent files in
> `sections/`). Architecture templates ONLY place the structural elements — containers, rows,
> sections — never content, never logic.
> PHASE A ONLY (architecture): real page logic (api-sdk call, rendering) is the ENGINEERING
> of `how-to-populate-page`.
> This how-to is a **CONSTRUCTOR**: probabilistic description + deterministic builder
> (`deterministic/build.py`).
> Lifecycle: used by later orchestrators once the instance is live; creates the page home, NOT
> the functional page.

## purpose
Produce the canonical page skeleton from a chosen **page architecture template** — the OMA page
contract: a page that is COMPLETELY independent of the layout that hosts it, with a valid minimum
of `body` container + at least one section, and every structural level optional beyond that.
The templates are INVOCABLE FROM ORCHESTRATORS (`--template <page-type>.<device-suffix>`): the
orchestrator that creates a page picks the architecture it needs; the template supplies the
containers/rows/sections skeleton.

## the page architecture templates (what --template selects)

Templates ONLY place structural elements (containers, rows, sections) — never content, never
logic. A template is the OUTSIDE-IN architecture of the page; the integrator owns POSITION.
**All templates live in this how-to** under `examples/_conforming/` (deterministic solutions);
`--template` SELECTS one.

### Naming convention — `<page-type>.<device-suffix>`

The name must DESCRIBE the architecture (`page-type`) and the DEVICE coverage (`device-suffix`,
the breakpoints the shell splits on). The full set of selectable templates is the registry below.

| Device suffix | Meaning | Breakpoint classes (Tailwind) |
|---------------|---------|-------------------------------|
| `d` | desktop only | visible `≥1024px` (`lg`) |
| `t` | tablet only | visible `768–1023px` (`md` … `lg:hidden`) |
| `m` | mobile only | visible `<768px` (`md:hidden`) |
| `dt` | desktop + tablet | mobile inherits/show separate |
| `dm` | desktop + mobile | tablet inherits desktop (most common split) |
| `dtm` | all three | every breakpoint provided |

- A template name is `kebab-page-type` + `.` + a NON-EMPTY device suffix whose characters are
  a permutation-subset of `d`/`t`/`m`; an invalid suffix → ABORT. — MUST

### Primitive templates (building blocks — composable)

A **primitive** is a template for ONE structural region (header / aside / footer / body), with
its breakpoint classes baked in. Primitives live under
`examples/_conforming/primitives/<region>/<type>.<device-suffix>.snippet`. They NEVER carry
page logic; a composite page template is BUILT from them.

| Region | Primitive types (that exist now) | Device variants |
|--------|----------------------------------|-----------------|
| `header` | `brand`, `nav` | `brand.d`, `brand.m`, `nav.d`, `nav.m` |
| `aside` | `nav` | `nav.d` |
| `footer` | `info`, `bottom-nav` | `info.d`, `bottom-nav.m` |
| `body` | `scroll` | `scroll.dtm` |

### Composite page templates (selectable — the registry)

A **composite** is a selectable page-architecture template built FROM primitives: its
`template.json` declares which primitive snippet fills each structural region, and its
`integrator.scaffold.ts` places the regions with `{{region:<name>}}` placeholders. Composites
live under `examples/_conforming/<page-type>.<device-suffix>/`.

| Selectable (`--template`) | Architecture (regions it places) | Device |
|---------------------------|-----------------------------------|--------|
| **`only-body.dtm`** | body only (body-container + one section) — a single file that IS the page | all |
| **`header-body.dtm`** | header (brand) + body; body = remaining space, ONLY scroll | all |
| **`header-aside-page.dtm`** | desktop header + left aside + mobile header + mobile footer + body-only-scroll | all |
| **`header-aside-page.dm`** | desktop header + left aside + mobile header + mobile footer (tablet inherits desktop) | desktop + mobile |

> Primitives and composites are all templates of this how-to; `--template` always SELECTS a
> COMPOSITE (a `page-type`.`device-suffix` folder). Primitives are never selected directly —
> they are composed by composites.

## select a template (the orchestrator contract)

When an orchestrator creates a page it passes **`--module <kebab>`** (the OWNING module, must
already exist), **`--page <kebab>`** (the page slug) and **`--template <page-type>.<device-suffix>`**.
NONE may be omitted or defaulted — the constructor ABORTS if the module, the page or its
architecture is not explicitly requested (non-negotiable conditions of entry).

- The builder resolves `examples/_conforming/<page-type>.<device-suffix>/`; a missing or
  invalid value → ABORT. — MUST
- The builder reads the composite's `template.json`, resolves each region to its primitive
  snippet, instantiates the placeholders, and assembles the integrator. — MUST
- Every instantiated page always places at minimum one `body-container` + one `data-section`
  (the OMA valid minimum). — MUST
- Templates place ONLY structure: no component, no api-sdk, no logic. — MUST

## adding a template (how to extend the registry)

1. Add primitives under `examples/_conforming/primitives/<region>/` if a needed region type
   does not exist.
2. Create `examples/_conforming/<page-type>.<device-suffix>/` with `README.md` (what it places),
   `template.json` (regions → primitive snippets + sections), and `integrator.scaffold.ts`
   (region placeholders).
3. Register it in the registry table above and in `deterministic/check.py` (the checker fails
WRITE INFO:    if a documented template has no folder, or a folder is undocumented).

## architecture (what to build — the skeleton)

### Page contract (OMA)
- A page is the ORCHESTRATOR: it provides `StateService` + `DataService` (providers),
  declares its metadata, and renders the UNIVERSAL INTEGRATOR. It never renders content
  directly. — MUST
- The page NEVER references the layout (ds-layout / main-layout / shell). The layout wraps
  the page; the page must be able to render inside ANY layout without change. — MUST
- A page is VALID with a minimum of one `data-container` (`body`) and at least one
  `data-section`. — MUST
- Every other structural level is OPTIONAL and governed by the page content:
  header / footer / aside containers, rows, subsections. Their absence is NOT an error. — MUST
- Structural markers are `data-container` (roles `header` / `body` / `footer` / `aside`) and
  `data-row` / `data-section` / `data-subsection`. The BODY container is always named
  `body-container` — deterministic so gates and the design mode can find it. — MUST

```
src/modules/<module>/pages/<module>-<page>/      # the produced page (stem = <module>-<page>)
  <stem>.page.ts                  # ORCHESTRATOR: providers + metadata + renders integrator
                                  #   (template=only-body.dtm: THIS file IS the page —
                                  #   orchestrator + integrator in one component, body + one section)
  <stem>.routes.ts                # page-local routes (not used by the module, kept for clarity)
  business/
    data/<stem>.data.service.ts   # data access layer (api-sdk in real modules)
    models/<stem>.model.ts        # typed contracts
    state/<stem>.state.service.ts # page state (signals) provided by the orchestrator
  integrators/
    <stem>-universal.integrator.ts# composes data-container/row/section layout + places sections
    index.ts
  sections/
    <stem>-<section>.section.ts   # DUMB sections: independent files, render only
    index.ts
  i18n/
    en.json
    es.json
  index.ts                        # barrel
```
The page is routed from `<module>.routes.ts` with the akuri-front pattern (inline
`loadComponent` — see `inventory.routes.ts`): `{ path: '<page>', loadComponent: () =>
import('./pages/<stem>/<stem>.page').then(m => m.<Stem>Page) }`. For
`--template only-body.dtm` the file set collapses to `<stem>.page.ts` + `<stem>.routes.ts` +
`business/` + `i18n/` + `index.ts` (no integrators/, no sections/ — the page component embeds
the body-container + one section directly). For the other composites (`header-body.*`,
`header-aside-page.*`) the full set above is produced, with the integrator composing the
template's regions from the selected primitives.

### Dumb sections
- A section is an independent file that renders ONLY: reads state (injected) or inputs,
  never mutates, never routes, never does http. — MUST
- A section knows NOTHING about the layout or the other sections. — MUST
- A page must be deployable in different layouts with zero impediment: the layout provides
  header/footer/aside; the page provides ONLY body content composed of sections. — MUST

## engineering (how it connects — at this level)
- The page is routed as a lazy child of ITS MODULE from `<module>.routes.ts` (inline
  `loadComponent`, akuri-front pattern). The module is ALREADY registered by the module's
  own how-to; this how-to only adds the page route. — MUST
- The orchestrator component is standalone + OnPush. — MUST
- THIS how-to adds NO api-sdk import, NO design-system import, NO logic — that is
  how-to-populate-page. — MUST
- The skeleton compiles (empty standalone orchestrator + a valid min of one body container
  and one section is a conforming page). — MUST

## preconditions (conditions of entry — ALL must hold or this does NOT run)
- `--root` / `--instance` / `--app-root` known and valid: the instance and its app-shell
  (where core/modules/shared live, e.g. `src/app`) are INPUT DATA decided by
  the orchestrator — a how-to never assumes an instance or its internal layout. — MUST
- A bootstrapped + laid-out workspace exists. — MUST
- `--module` is REQUIRED (kebab) and MUST ALREADY EXIST under `<app-root>/modules/<module>`
  with its `<module>.routes.ts`; a missing module → ABORT. The orchestrator MUST say which
  module owns the page; the constructor NEVER guesses it. — MUST
- `--page` (kebab slug) is REQUIRED — valid and NOT already present as
  `<module>/pages/<module>-<page>` under the module. — MUST
- `--template` is REQUIRED — kebab-page-type + `.` + non-empty device suffix (chars subset of `d`/`t`/`m`); a missing or invalid value → ABORT. The orchestrator MUST request the module, the page and its architecture explicitly; the constructor NEVER guesses them. — MUST

## steps
1. The ORCHESTRATOR invokes `python3 deterministic/build.py --root <monorepo> --instance <name> --app-root <app-shell> --module <kebab-module> --page <kebab-slug> --template <page-type>.<device-suffix>` — `--module`, `--page` and `--template` are REQUIRED; a missing any → ABORT (no default, no guess). It solves
   `examples/_conforming/<page-type>.<device-suffix>/`, reads `template.json`, composes
   the integrator from the region primitives, creates the page skeleton under
   `modules/<module>/pages/<module>-<page>/` (orchestrator + page routes + business/ +
   integrators/ + sections/ barrels + i18n, idempotently), and wires the lazy route into
   `<module>.routes.ts`.
2. Verify: skeleton files present; route wired in the module routes.
3. `npm run build` (RC=0).

## gate (engineering gate)
- The deterministic builder exits 0 (verifies root/instance/page/template + manifest +
  primitives, never guesses). It ABORTS when `--page` or `--template` is missing (neither
  has a default — non-negotiable conditions of entry). — MUST
- The page skeleton conforms to the OMA page contract: orchestrator present,
  integrators/ + sections/ present (except `only-body.dtm`, which collapses them into the
  page component), `business/` present, no layout reference. — MUST
- The placed structure matches the chosen template (per its `template.json`); every region
  referenced has a primitive, and every composite places at least `body-container` + one
  `data-section`. — MUST
- A page with ONLY `body-container` + one section is VALID (absence of header/footer/aside
  /rows/subsections is NOT penalized). — MUST
- `npm run build` RC=0.
- The FUNCTIONAL page (api-sdk call + rendering) is NOT this how-to; it is the engineering
  gate of `how-to-populate-page`.

## how it is invoked (orchestrator role)
This how-to is the PHASE A skeleton of the page. `how-to-populate-page` (Phase B) builds the
real functional page against akuri-back through the api-sdk.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
