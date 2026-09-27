---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: README
summary: The construction machine of **akuri-front**, a NEW standalone Angular workspace (sibling of
---

# Specification — Frontend Angular (akuri-front sandbox)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: The construction machine of **akuri-front**, a NEW standalone Angular workspace (sibling of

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

WRITE INFO: > Element-id: `frontend.angular.akuri-front` · Version: 22 (`@angular/cli ^22.0.8`)
> Level: L4 (per-technology) · Area: A2 (declares) · Coherence: A3 target `akuri-front/` (workspace standalone), entry `src/main.ts`

The construction machine of **akuri-front**, a NEW standalone Angular workspace (sibling of
`akuri-back` at the monorepo root). Its intent: using the **api-sdk** (orval-generated from the
akuri-back OpenAPI) and a **design-system** (CSS + Tailwind 4), show FUNCTIONAL pages that talk to
the akuri-back sandbox. This folder is the A2 specification: rules (what is invariant), how-tos
(how each artifact is built), orchestrators (how composite actions are assembled).

## Capítulos (verticalidad — cada capítulo exige que los anteriores existan)

The A2 `angular/` is organized in **chapters**, ordered by construction verticality. **Rule of
verticality**: nothing is built if its preconditions do not exist — a chapter requires the
artifacts of every preceding chapter (and declares this in each of its how-tos/orchestrators).

```
01-bootstrap ─► 02-design-system ─► 03-app-elements ─► 04-state-and-api-sdk ─► 05-solution-templates ─► 06-fake-data · 07-fab
```

| # | Chapter | Purpose | Gate |
|---|---------|---------|------|
| `01-bootstrap` | FACE 1 — create the STANDARD, ready-to-use workspace: CLI, arquitectural base, standard libs, environments, versioning (git), `core/` · `modules/` · `shared/`, transloco, operation scripts | the app is "standard, ready to use" |
| `02-design-system` | **CHAPTER SPECIAL** — the design-system: its internal structure (tokens, components, layout primitives, fonts, theme) AND its usage rules | tokens-only, domains, universal, outside-in layout, consumption |
| `03-app-elements` | build · maintain · operate the app elements: **modules**, **pages**, **layouts**, **routing** (lazy load, URL contract, guards) via architecture templates | skeleton-vs-population |
| `04-state-and-api-sdk` | state services + connection through the **api-sdk** (data → state → post), the only backend contact | api-sdk-only-contact, state/load-post patterns, bff-only-egress |
| `05-solution-templates` | **CHAPTER SPECIAL** — prefabricated, reproducible-but-modifiable templates of KNOWN page structures: standard lists, lists with filters / KPIs / dual list+cards, integrated CRUD (browse/edit/new/delete), individual CRUD, CRUD with tabs, standard forms. DETERMINISTIC tools for consistency | each template: deterministic builder + conformance check |
| `06-fake-data` | frontend fake data, switchable with the real backend (isMock pattern) | fake-data-switcheable |
| `07-fab` | the Floating Action Button (design-mode) — its own chapter | fab-governance |

## The structural chapters (fixed architecture — THIS is the spec)

- **Standalone workspace, not a project inside AkuriMarket-platform.** `akuri-front/` at the
  monorepo root, its own `angular.json`, npm-based (like `akuri-back`), created by the Angular CLI.
- **Style = CSS** (Angular `--style=css`) + **Tailwind CSS 4** (PostCSS `@tailwindcss/postcss`),
  imported in `src/styles.css` via `@import "tailwindcss"`. No SCSS/SASS/LESS in akuri-front.
- **Canonical layout** (source-layout rule), created/adjusted by the orchestrator:
  ```
  akuri-front/
    src/
      app/
        core/        # app-level singletons: config, http interceptor, auth/guard, api base URL
        modules/     # feature pages: one folder per functional page (uses api-sdk + design-system)
        shared/
          api-sdk/   # the ONLY backend contact — orval-generated typed client from akuri-back OpenAPI
          design/
            tokens/         # design tokens, one file per domain (brand/status/surfaces/typography/effects/layout/forms/components/data-viz/design-mode)
            theme.css       # Tailwind-4 @theme block
            system/         # runtime mechanisms — theme/viewport/ds-inspector services + themes model
            components/     # reusable design-system components (button, card, input, badge, ...) + layout primitives
            fonts/          # font-face declarations / font assets
            showcase/       # a SHOWCASE: example pages (gallery) inside the design folder
            docs/           # client-side design directives (documentation only)
          layouts/   # app shells consumed by the application layout
  ```
- **Backend contact ONLY through the api-sdk** (`shared/api-sdk`) — no raw `HttpClient` in pages,
  no direct URLs to akuri-back. The SDK is regenerated from the akuri-back OpenAPI contract.
- **Design-system consumption**: pages and showcase consume `design/` (tokens, components, fonts).
  Functionality is styled with design tokens + Tailwind utilities; the system uses plain CSS.
- **Showcase with pages INSIDE the design folder** (`design/showcase/`): a gallery of examples of
  the design system (components, tokens, typography), reachable via its own route module. It is the
  ONLY place where static/sample data is allowed (it is an example surface, not a functional page).
- **Functional pages** live in `modules/` and DO call akuri-back through the api-sdk (real data —
  the sandbox backend), proving the wiring end-to-end.
- **Backend connection pattern (per page)**: the data service (`business/data/*.data.service.ts`)
  is the page's SOLE api-sdk contact (injects the generated controller service, exposes separate
  load/write methods + isMock). The state service (`business/state/*.state.service.ts`) consumes
  ONLY the data service, owns the lifecycle (primary load on init, secondary loads, submit path)
  and exposes signals. Sections render from state and call state actions only. Governed by
  `04-state-and-api-sdk/rules/api-sdk-state-pattern` + `04-state-and-api-sdk/rules/api-sdk-load-post-pattern`;
  built by `04-state-and-api-sdk/how-tos/how-to-connect-{data,state}-service` +
  `04-state-and-api-sdk/how-tos/how-to-post-to-backend`, assembled by
  `04-state-and-api-sdk/orchestrators/orchestrate-connect-page-to-backend`.

## The design-system layer (the `ds-` naming convention) — desacople por naming

The design system is a **layer of the look & feel**, implemented with Tailwind-4 (tokens, theme,
utilities) + Angular (standalone OnPush components). It is NOT a separate technology with its own
runtime: everything lives in `src/shared/design/` inside the Angular workspace. To keep its
concerns desacopladas from "how Angular works" and from "data handling" (api-sdk/backend), its
artifacts are marked by name, not by folder:

- **`02-design-system/how-tos/how-to-ds-*`** — the design-system PRODUCERS: the DS skeleton
  (`how-to-ds-create`), tokens (`how-to-ds-populate`, `how-to-ds-token`), components
  (`how-to-ds-component`) and layout primitives (`how-to-ds-layout`). They build the look & feel.
- **`02-design-system/rules/ds-tokens-only`**, **`02-design-system/rules/ds-tokens-domain-files`**,
  **`02-design-system/rules/ds-tokens-universal`**, **`02-design-system/rules/ds-layout-modular`**,
  **`02-design-system/rules/design-system-consumption`** / **`02-design-system/rules/styling-css-tailwind`**
  — the design-system layer invariants (tokens only, domains, universal, outside-in layout,
  pages consume tokens/components).
- **`02-design-system/rules/build-on-demand`** — the design-system YAGNI invariant: a component
  exists ONLY when it has a real consumer (no build "just in case"); undesirable states
  (error/danger/warning) are handled inside the components that exist, never as speculative ones.
- **`02-design-system/orchestrators/orchestrate-create-design-system-element`** — the composite
  action of the design-system layer.

CONSUMERS (`how-to-create-showcase`, `how-to-create-page`, `how-to-populate-page`, layouts) DO NOT
carry the prefix: they are Angular construction that *consumes* the design system, not producers.
A how-to with the `ds-` prefix builds the look & feel; a how-to without it builds Angular logic or
data handling. — MUST

NOT part of the scope: SSR, signals-store patterns, SCSS/SASS, direct REST calls outside the api-sdk,
or reusing the AkuriMarket-platform workspace. This variant is a **construction convention (spec)**,
not a rule — but it is the fixed architecture, and every how-to/orchestrator builds against it.

## The build/audit order (fixed) — architecture → engineering → functionality

1. **Architecture** — structure-checker: is each thing in the canonical folder (core / modules /
   shared/api-sdk / shared/design/...)? Is the layout respected?
2. **Engineering** — connection-checker: does the page import its components/tokens? Does the
   api-sdk resolve from the OpenAPI contract? Is the route wired? No dangling reference.
3. **Functionality** — behavior-gate: build (`ng build`) exit 0 + boot probe. Only after 1 and 2.

## Skeleton vs population (two-phase construction — the how-tos respect this)

Construction is ALWAYS two-phase, per element:

- **Phase A — ARCHITECTURE (skeleton):** the BASE how-tos (`how-to-<element>-architecture` /
  the base builders) create ONLY the canonical folders + placeholder files + wiring stubs. NO
  engineering: no real tokens, no component implementations, no generated SDK body, no page logic.
  The instance is left buildable but empty of logic.
- **Phase B — ENGINEERING (population/adjustment):** SPECIFIC how-tos/orchestrators per element
  (`how-to-populate-<element>`, `orchestrate-create-<element>`) BUILD and ADJUST that element:
  real api-sdk generation, real design tokens/fonts/components, real layouts, real pages.
  Each runs only when its element skeleton exists (precondition chain).

There IS a specific how-to and orchestrator for building/adjusting each element:
api-sdk, design-system (tokens/fonts/components), components, layouts, pages. The base how-tos
never populate — they leave the engineering to the element-specific artifacts.

## The precondition chain (fixed) — rule of verticality

```
CLI angular (ng) ─► workspace (ng new) ─► layout core/modules/shared ─► design-system+tailwind ─► api-sdk ─► state ─► page ─► solution-templates ─► fake-data / fab
       required to:      required to:            required to:                    required to:                  required to:        required to:        (nothing builds further)
```

Each how-to/orchestrator declares its preconditions (in its `## preconditions` section) and the
deterministic checkpoint verifies they hold before writing. If a precondition fails, the artifact
does NOT run. This is the **rule of verticality** — nothing is built without its preceding stage.

## Barrel

### 01-bootstrap — Fase 1: workspace standard

| Kind | Artifact | Governs / Constructs |
|------|----------|----------------------|
| Rule | `01-bootstrap/rules/canonical-files/canonical-files.md` | the whitelist (angular.json, tsconfig*, postcss/tailwind config, orval output, dist/, node_modules/, .env) |
| Rule | `01-bootstrap/rules/source-layout/source-layout.md` | canonical core/modules/shared(+design) layout, one folder per feature, showcase inside design |
| How-To (base) | `01-bootstrap/how-tos/how-to-init-angular-workspace/` | `ng new akuri-front --style=css --standalone --routing` + npm deps baseline (skeleton) |
| How-To (base) | `01-bootstrap/how-tos/how-to-layout-angular-instance/` | create core/ modules/ shared/api-sdk shared/design + tsconfig paths + routes wiring (skeleton) |
| How-To (base) | `01-bootstrap/how-tos/how-to-configure-transloco-i18n/` | transloco i18n base config |
| How-To (gap) | `01-bootstrap/how-tos/how-to-configure-environments/` | environments (`environment.*.ts`), per-environment config |
| How-To (gap) | `01-bootstrap/how-tos/how-to-manage-git/` | versioning system (git) for the workspace |
| How-To (gap) | `01-bootstrap/how-tos/how-to-write-operation-scripts/` | basic operation scripts (build/lint/test/start...) in package.json |
| How-To (populate) | `01-bootstrap/how-tos/how-to-adjust-layout/` | ENGINEERING: adjust the canonical layout (move/add folders) when a page/feature needs it |
| Orchestrator | `01-bootstrap/orchestrators/orchestrate-create-angular-instance/` | CLI verify → ng new → layout → tailwind → design-system → api-sdk → showcase → page → build+boot → record instance (PHASE A skeleton) |
| Orchestrator | `01-bootstrap/orchestrators/orchestrate-create-layout/` | build/adjust a layout or folder in the canonical structure — Phase B |

### 02-design-system — the design system (CHAPTER SPECIAL)

| Kind | Artifact | Governs / Constructs |
|------|----------|----------------------|
| Rule | `02-design-system/rules/styling-css-tailwind/styling-css-tailwind.md` | plain CSS + Tailwind 4 only; no SCSS/SASS/LESS; tokens drive theming |
| Rule | `02-design-system/rules/design-system-consumption/design-system-consumption.md` | pages consume design tokens/components/fonts; showcase is the only static example surface |
| Rule | `02-design-system/rules/ds-tokens-only/ds-tokens-only.md` | no hardcoded styling; every visual value is a design token (`var(--ds-*)`); token names are semantic (role), never a literal color |
| Rule | `02-design-system/rules/ds-tokens-domain-files/ds-tokens-domain-files.md` | tokens organized one DOMAIN per file; no domain mixing; contrast pairing; design-mode owns FAB/design-tooling tokens |
| Rule | `02-design-system/rules/ds-tokens-universal/ds-tokens-universal.md` | universal `ds-` prefix, no product names, brand injected via config surface, exportable/parametrizable |
| Rule | `02-design-system/rules/ds-layout-modular/ds-layout-modular.md` | page built outside-in: layout → page → containers → rows → sections → subsections; primitives carry no logic |
| Rule | `02-design-system/rules/build-on-demand/build-on-demand.md` | a component exists ONLY when it has a real consumer; no speculative undesirable states |
| How-To (base) | `02-design-system/how-tos/how-to-configure-tailwind-4/` | install tailwindcss@4 + @tailwindcss/postcss, postcss.config, `@import "tailwindcss"` (skeleton) |
| How-To (base) | `02-design-system/how-tos/how-to-ds-create/` | tokens/ + theme + layout/ primitives + fonts/ + components placeholders (skeleton) |
| How-To (populate) | `02-design-system/how-tos/how-to-ds-populate/` | ENGINEERING: real tokens by domain, fonts, design-system components, showcase example pages |
| How-To (populate) | `02-design-system/how-tos/how-to-ds-token/` | ENGINEERING: add ONE design token to its domain file |
| How-To (populate) | `02-design-system/how-tos/how-to-ds-component/` | ENGINEERING: build/adjust one design-system component (`ds-` selector, tokens only) |
| How-To (populate) | `02-design-system/how-tos/how-to-ds-layout/` | ENGINEERING: build/adjust one outside-in layout primitive |
| Orchestrator | `02-design-system/orchestrators/orchestrate-create-design-system-element/` | build/adjust ONE design-system element (tokens / fonts / component) — Phase B |

### 03-app-elements — build · maintain · operate modules / pages / layouts / routing

| Kind | Artifact | Governs / Constructs |
|------|----------|----------------------|
| Rule | `03-app-elements/rules/skeleton-vs-population/skeleton-vs-population.md` | base how-tos scaffold ONLY (architecture); engineering happens in populate how-tos |
| How-To (base) | `03-app-elements/how-tos/how-to-create-page/` | page skeleton under modules/ (OMA page contract: orchestrator → integrator → sections) |
| How-To (base) | `03-app-elements/how-tos/how-to-create-layout/` | app-shell skeleton under shared/layouts/ (OMA layout contract: page contract + page-container with router-outlet) |
| How-To (base) | `03-app-elements/how-tos/how-to-create-showcase/` | showcase skeleton (architecture inside design folder) |
| How-To (populate) | `03-app-elements/how-tos/how-to-populate-page/` | ENGINEERING: build/adjust a functional page (api-sdk + design-system + tailwind) |
| Orchestrator | `03-app-elements/orchestrators/orchestrate-create-page/` | build/adjust a functional page end-to-end — Phase B |
| _Routing_ | `03-app-elements/routing/` | the routing system: URL contract (`/tier/module/page`), lazy load, guards, module route providers — rules + how-tos (to be created) |
| _Modules/Layouts_ | `03-app-elements/` | how-to-create-module, how-to-populate-layout, etc. (to be created — the OMA architecture templates) |

### 04-state-and-api-sdk — state + backend connection

| Kind | Artifact | Governs / Constructs |
|------|----------|----------------------|
| Rule | `04-state-and-api-sdk/rules/api-sdk-only-contact/api-sdk-only-contact.md` | the ONLY backend contact is shared/api-sdk (orval); no raw http, no mock in functional pages |
| Rule | `04-state-and-api-sdk/rules/api-sdk-state-pattern/api-sdk-state-pattern.md` | state consumes the data service ONLY; data service is the page's sole sdk contact; CRUD flows state → data |
| Rule | `04-state-and-api-sdk/rules/api-sdk-load-post-pattern/api-sdk-load-post-pattern.md` | page lifecycle: CRUD set mapped onto primary load / secondary / refresh / submit; observable by signals |
| Rule | `04-state-and-api-sdk/rules/api-sdk-freshness/api-sdk-freshness.md` | after ANY backend change, the SDK MUST be regenerated |
| Rule | `04-state-and-api-sdk/rules/bff-only-egress/bff-only-egress.md` | egress: backend only via BFF |
| How-To (base) | `04-state-and-api-sdk/how-tos/how-to-create-api-sdk/` | orval.config + generated/ placeholder (skeleton) |
| How-To (populate) | `04-state-and-api-sdk/how-tos/how-to-populate-api-sdk/` | ENGINEERING: generate the orval client from akuri-back OpenAPI |
| How-To (populate) | `04-state-and-api-sdk/how-tos/how-to-connect-data-service/` | the page's data service — sole sdk contact; CRUD set + isMock switch |
| How-To (populate) | `04-state-and-api-sdk/how-tos/how-to-connect-state-service/` | the page's state service — lifecycle use cases; consumes data ONLY |
| How-To (populate) | `04-state-and-api-sdk/how-tos/how-to-post-to-backend/` | the front→back WRITE use cases (create/update/delete) |
| Orchestrator | `04-state-and-api-sdk/orchestrators/orchestrate-connect-page-to-backend/` | wire ONE OMA page to akuri-back (data → state → post) |

### 05-solution-templates — prefabricated, DETERMINISTIC solution templates (CHAPTER SPECIAL)

Reproducible-but-modifiable templates of KNOWN page structures. Each is a **deterministic tool**:
reproducible (`deterministic/build.py` — same inputs → same structure), modifiable (output is a
readable starting point), consistent (`deterministic/check.py` — conformance gate). Each EXIGES
`04-state-and-api-sdk` + `02-design-system` (verticality).

| Template | Purpose |
|----------|---------|
| `05-solution-templates/how-tos/how-to-listado-standard/` | standard list |
| `05-solution-templates/how-tos/how-to-listado-filtros/` | list with filters |
| `05-solution-templates/how-tos/how-to-listado-kpis/` | list with KPIs |
| `05-solution-templates/how-tos/how-to-listado-dual/` | dual list + cards |
| `05-solution-templates/how-tos/how-to-crud-integrado/` | integrated CRUD (browse/edit/new/delete) |
| `05-solution-templates/how-tos/how-to-crud-individual/` | individual CRUD per operation |
| `05-solution-templates/how-tos/how-to-crud-tabs/` | CRUD with tabs (multiple forms) |
| `05-solution-templates/how-tos/how-to-formularios-standard/` | standard form templates |
| `05-solution-templates/orchestrators/` | one orchestrator per template (assemble → generate → verify) |

### 06-fake-data — frontend fake data switchable with backend

| Kind | Artifact | Governs / Constructs |
|------|----------|----------------------|
| Rule | `06-fake-data/rules/fake-data-switcheable/fake-data-switcheable.md` | the isMock pattern: fake data is switchable with the real backend, never hardcoded |
| How-To | `06-fake-data/how-tos/how-to-use-fake-data/` | how to implement/consume fake data behind the isMock switch |
| Orchestrator | `06-fake-data/orchestrators/orchestrate-connect-fake-data/` | connect ONE surface to fake or real data |

### 07-fab — the Floating Action Button (CHAPTER SPECIAL)

| Kind | Artifact | Governs / Constructs |
|------|----------|----------------------|
| Rule | `07-fab/rules/fab-governance/fab-governance.md` | when/how the FAB is used, its design-mode semantics |
| How-To | `07-fab/how-tos/how-to-fab/` | build/adjust/operate the FAB |
| Orchestrator | `07-fab/orchestrators/orchestrate-fab/` | composite FAB action |

## build-and-audit vs rules-and-specs

- `rules/` = ONLY the strict invariants (few, MUST, no exception). The architecture *shape* (the
  fixed layout above) is a **spec (how-to/orchestrator)**, not a rule.
- `how-tos/` = the construction conventions (this is where the "how" lives).
- `orchestrators/` = composite build plans that invoke how-tos in canonical order with bundled rules.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
