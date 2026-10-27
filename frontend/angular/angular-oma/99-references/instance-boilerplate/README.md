---
file: README.md
doc-type: README
level: L3
area: A2
position: 3
title: INSTANCE_BOILERPLATE
summary: A completion kit applied ON TOP of the Angular CLI — create the workspace with
  `ng new`, then drop in core/, the design system, i18n (transloco), Tailwind, environments,
  routing/layouts/modules and the other Akuri-OMA pieces.
---

# instance-boilerplate — CLI-first completion kit

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: how to turn a fresh `ng new` workspace into an Akuri-OMA instance.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CLI_FIRST_THEN_COMPLETE; ARCH_PATTERN=CANONICAL_LAYOUT.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SKELETON_THEN_POPULATE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > Always start from the CLI; complete it with the Akuri-OMA kit

## The workflow (CLI first)

```
# 1. Create the workspace with the official CLI (never hand-make it)
ng new <name> --style=css --standalone --routing

# 2. Install the Akuri-OMA baseline dependencies
npm i -D tailwindcss @tailwindcss/postcss postcss
npm i @jsverse/transloco lucide-angular

# 3. Overlay this kit (config + core + i18n + routing + layout + environments + assets)
cp -r instance-boilerplate/files/src/*        <name>/src/
cp    instance-boilerplate/files/postcss.config.json <name>/
#    merge instance-boilerplate/files/tsconfig.paths.json     into <name>/tsconfig.json
#    merge instance-boilerplate/files/angular.schematics.json into <name>/angular.json
#    (projects.<name>.schematics) — components are standalone + INLINE (no .html/.css)
rm -f <name>/src/app/app.html <name>/src/app/app.css   # our app.ts uses an inline template

# 4. The DESIGN SYSTEM is INCLUDED in this kit (real one). Also copy the UX layer and the
#    shared core it depends on (already in files/):  src/app/shared/{design,ux,core}
#    Dependencies: @angular/cdk, lucide-angular (and @jsverse/transloco)
npm i @angular/cdk lucide-angular @jsverse/transloco --legacy-peer-deps

# 5. Add the api-sdk (the ONLY backend contact) under src/app/shared/api-sdk/

# 6. Build
ng build
```

**Automated:** `python3 build-instance.py --name <name> [--dir <ws>]` performs steps 3–5
idempotently — overlay `files/`, merge `tsconfig.json` aliases, merge `angular.json` schematics
+ budgets, remove the CLI's `app.html`/`app.css`, and generate the themes. Then verify the
result with the instance gate:

```
python3 ../../rules/instance/instance-conformance/deterministic/check-instance-conformance.py --path <ws>
```

PASS = the instance carries **every mechanism this kit contemplates**, per the declarative
`rules/instance/instance-conformance/instance-manifest.json`.

Why CLI-first: the CLI gives the standard, update-friendly workspace (angular.json, tsconfig,
builders); we only **add** what OMA needs, so a newcomer who knows Angular already knows most
of it.

## What the kit adds (`files/`)

| Path | Why |
|---|---|
| `postcss.config.json` | Tailwind 4 PostCSS plugin |
| `tsconfig.paths.json` | aliases `@core/*`, `@shared/*`, `@modules/*`, `@environments/*` (keep `baseUrl` + `ignoreDeprecations` for TS 6) |
| `angular.schematics.json` | makes `ng generate component` emit a **standalone component with INLINE** template+styles — no separate `.html`/`.css` (Akuri-OMA convention) |
| `angular.budgets.json` | raises the build budgets (the DS components are richer than Angular's defaults) |
| `src/styles.css` | the single global CSS entry: Tailwind 4 + tokens + dark variant + token defaults |
| `src/environments/environment.ts` (+ `.develop`, `.prod`) | one file per target |
| `src/app/config.ts` | app constants (default language, available languages) |
| `src/app/app.config.ts` | providers only: router, HTTP + interceptors (base-url/language/auth), transloco, global error handler |
| `src/app/app.ts` | root renders the top-level `<router-outlet/>` |
| `src/app/app.routes.ts` | eager layout + lazy children + `**` fallback |
| `src/app/core/` | `guards/` · `interceptors/` (base-url · language · auth · network · error) · `i18n/` (transloco loader + language) · `error/` (api-error + global handler) · `notification/` (the single channel) · `observability/` (logger seam) · `auth/` (state + service, single-flight refresh) · `data/` (global origin api ⇄ mock) · `icons/` · `services/` (working-memory = M4, network-state) |
| `src/app/shared/design/` | the **REAL design system** (included): `tokens/`, `theme.css`, `system/`, `components/` (ds-*), `fonts/`, `showcase/` + the design-mode **FAB** |
| `src/app/shared/ux/` | the UX layer the DS uses (charts, dashboard, forms, feedback — incl. the notification host) |
| `src/app/shared/core/` | shared core the DS depends on: `settings/`, `dashboard-layout/`, `interceptors/`, `version/` |
| `src/app/shared/themes/` + `public/assets/themes/` | data-driven **THEMES** (the design-system catalog): colors + fonts + mode, switched from the FAB |
| `src/app/shared/api-sdk/` (+ `simulation/`) | the ONLY backend contact — typed controllers; the temporary **simulation** is an in-memory dev backend (auth + catalog) |
| `src/app/shared/layouts/main/` | the shell: `ds-container kind="display"` + areas, header/nav/account/footer **sections** and the design-mode **`<ds-fab />`** |
| `src/app/modules/welcome/`, `modules/catalog/` | real modules: `<module>.routes.ts` + canonical pages (VL2) with `business/` (contract · state · data · models) + `sections/` — welcome (hero/DS showcase) and catalog (list/detail/form CRUD) |
| `src/app/modules/auth/` | the login page (`/auth/login`, VL1) + the `authGuard` applied to the shell |
| `src/app/shared/pages/not-found/` | a shared page (the 404) outside any module |
| `public/assets/i18n/{es,en}.json` | seed translations (Angular 22 serves `public/`; the transloco loader reads `/assets/i18n/<lang>.json`). The base-url interceptor skips static assets |
| `public/assets/themes/registry.json` + `<id>.json` | the generated theme configs (run `build-themes.py`; `build-instance.py` does it for you) |

## Not included — bring them (referenced, not duplicated)

- The **api-sdk**: generate the typed client (e.g. orval) under `src/app/shared/api-sdk/`.
- The **agnostic design inputs** (DS + look & feel): see `../../design-inputs.md`.

## i18n: one global file vs per-module SCOPES

This kit ships ONE global translation file (`public/assets/i18n/<lang>.json`) — simplest for a
starter. For a LARGE instance a module can move to a **lazy scope**:
1. put the module's keys **without** the namespace prefix in `public/assets/i18n/<scope>/<lang>.json`;
2. add `providers: [provideTranslocoScope({ scope: '<scope>', alias: '<NAMESPACE>' })]` to the
   module's routes;
3. load the scope with a `*transloco="let t; scope: '<scope>'"` directive in the module's pages
   (the alias makes the merged keys resolvable as `<NAMESPACE>.KEY` by the global `| transloco` pipe);
4. only then remove those keys from the global file.

The scope must load successfully: a failing scope **aborts the directive's content** (its pages
render nothing) — so verify `assets/i18n/<scope>/<lang>.json` returns 200 before switching.

## The `welcome` example page (a complete Akuri-OMA page)

`src/app/modules/welcome/pages/welcome/` is a full example of the page model:

```
welcome.page.ts                       orchestrator (composition root): declares @akuri-page
                                      (VL2/FL1), consumes the state CONTRACT, passes each
                                      dumb section its data via @Input; responsive; inline
business/
  contracts/welcome.state.contract.ts the SEAM (the view depends on this)
  state/welcome.state.service.ts      state + actions + lifecycle M1–M4 (working memory snapshot)
  data/welcome.data.service.ts        the ONLY data contact; owns the mock switch (mock ⇄ real)
  data/welcome.mock.data.ts           fake data (SAME type as the real); texts = i18n keys
  models/welcome.model.ts             typed models
sections/                             dumb sections (data via @Input, never inject state)
  welcome-hero.section.ts             hero (text + image from /assets/img + CTA button)
  welcome-ds-showcase.section.ts      key design-system elements (colors, typography, radius…)
  index.ts                            barrel
```

(The page **header** lives in the LAYOUT shell — `shared/layouts/main/sections/main-header.section.ts` —
not in the page: header/nav/account are chrome.)

It demonstrates: the two decoupled layers · the state contract · working memory (M4: snapshot
first, load fallback) · the mock switch · i18n (ES/EN via transloco) · a hero image + brand
**logos** (header mark + white mark over the hero) + a custom **favicon** from `public/` ·
responsive layout through the container spine · the design-mode **`<ds-fab />`** (hosted by the
layout's `display`). All visual values are tokens (no literals) and all texts are translatable.

**This example passes the pack's page rules** (`page-architecture-declared`,
`page-conformance-declared`, `state-contract-required`, `business-layer-structure`,
`mock-switch-isolated`, `logic-no-design-import`, `ds-tokens-only`, `no-raw-img`) — it is the
canonical reference for building a page.

## Rules it respects

Only the layout renders the page `<router-outlet/>` · layouts eager, modules lazy · plain CSS
+ Tailwind 4 over tokens (no preprocessor) · no `HttpClient` in pages (only the api-sdk) · the
bootstrap holds no logic · M4 uses the working-memory snapshot (snapshot first, backend fallback).

Whole-instance conformance is the ruleset **`angular-instance`** (gate `instance-conformance`):
the instance must carry every mechanism this kit contemplates — see `instance-manifest.json`.
Pages follow the ruleset **`angular-page`**; file/folder names follow **`angular-naming`**.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the kit holds when a fresh `ng new` + this overlay builds and the layout renders
the page outlet.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
