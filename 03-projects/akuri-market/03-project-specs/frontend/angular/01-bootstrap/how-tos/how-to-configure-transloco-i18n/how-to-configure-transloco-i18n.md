---
file: how-to-configure-transloco-i18n.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_CONFIGURE_TRANSLOCO_I18N
summary: Provide the app with runtime i18n: two languages (`en`, `es`), per-page translation files,
---

# How-To — Configure Transloco i18n (per-page translations, merged)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Provide the app with runtime i18n: two languages (`en`, `es`), per-page translation files,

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

WRITE INFO: > File: 03-project-specs/frontend/angular/01-bootstrap/how-tos/how-to-configure-transloco-i18n/how-to-configure-transloco-i18n.md
> Constructs/operates: the app-wide Transloco i18n pipeline — every page/module owns its own
> `i18n/en.json` + `i18n/es.json`, and `tools/i18n-merge.js` consolidates them into a single
> per-language asset (`public/assets/i18n/<lang>.json`) that Transloco loads at runtime. Same
> pattern as AkuriMarket-platform apps. The design-system `LANGUAGE_SERVICE` token is satisfied
> by the app-owned `LanguageStateService`, so the `ds-fab` language toggle works.
> This how-to is a **CONSTRUCTOR**: probabilistic description + deterministic builder
> (`deterministic/build.py`) + deterministic checker (`deterministic/check.py`).

## purpose
Provide the app with runtime i18n: two languages (`en`, `es`), per-page translation files,
zero runtime cost (one HTTP GET per language), and the language toggle wired into the design
system.

## architecture (what to build — the engineering)
```
src/app/core/i18n/transloco-http.loader.ts   # TranslocoLoader: GET /assets/i18n/<lang>.json
src/app/core/i18n/language.state.service.ts  # app-owned state, implements ILanguageService
src/app/core/i18n/language.interceptor.ts    # adds Accept-Language / X-App-Language headers
src/app/core/i18n/{en,es}.json               # global namespaces (APP, DS, common)
src/app/**/i18n/{en,es}.json                 # per-page/module translation files (local source)
tools/i18n-merge.js                          # consolidates all i18n/* into public/assets/i18n/*
public/assets/i18n/{en,es}.json              # auto-generated merged assets (runtime source)
```
Registered in `app.config.ts` via `provideTransloco`, `provideTranslocoLoader`, and
`{ provide: LANGUAGE_SERVICE, useExisting: LanguageStateService }`.

## engineering (how it connects — at this level)
- The app MUST provide `provideTransloco` with `availableLangs: ['en','es']`, `defaultLang: 'en'`,
  `fallbackLang: 'en'`, `reRenderOnLangChange: true`, `prodMode: !isDevMode()`. — MUST
- The app MUST provide the loader (`provideTranslocoLoader(TranslocoHttpLoader)`) whose
  `getTranslation(lang)` loads `/assets/i18n/<lang>.json`. — MUST
- Every page/module MUST own its translations under its own `i18n/` folder:
  `page/i18n/en.json` + `page/i18n/es.json` (both always created). — MUST
- Top-level keys MUST be unique project-wide (scope = page/module, e.g. `PASSPORT_LOGIN`); the
  merge tool FAILS on collisions (never silently overwrites). — MUST
- The design-system `LANGUAGE_SERVICE` token MUST be provided by the app-owned
  `LanguageStateService` (which implements `ILanguageService`), so the `ds-fab` toggle appears
  and is functional. — MUST
- The language interceptor MUST be registered in `provideHttpClient` interceptors
  (`Accept-Language` + `X-App-Language` on every request). — MUST
- Global namespaces (APP, DS, common) live in `core/i18n/`; nothing product-specific there. — MUST

## preconditions (conditions of entry — ALL must hold or this does NOT run)
- `--root` / `--instance` / `--app-root` known and valid: the instance and its app-shell
  (where core/modules/shared and app.routes.ts live, e.g. `src/app`) are INPUT DATA decided by
  the orchestrator — a how-to never assumes an instance or its internal layout. — MUST
- Transloco (`@jsverse/transloco`) is installed and listed in the app's dependencies. — MUST
- The app bootstraps with `provideHttpClient`. — MUST
- The design-system skeleton exists (`src/shared/design/system/index.ts` with `LANGUAGE_SERVICE`). — MUST
- `tools/i18n-merge.js` exists and is wired into `prebuild`/`prestart`. — MUST

## steps
1. Run the deterministic builder: `python3 deterministic/build.py --root <monorepo> --instance <name> --app-root <app-shell>`.
   It scaffolds the core i18n loader/state/interceptor, the global `en.json`/`es.json`, the merge
   tool, and the prebuild/prestart wiring (idempotent, non-destructive).
2. Run `npm run i18n:merge` to generate `public/assets/i18n/{en,es}.json`.
3. Verify the merged asset contains every top-level namespace (APP, DS, page keys...).
4. `npm run build` (RC=0) — the prebuild hook runs the merge first.

## gate (engineering gate)
- `deterministic/check.py <how-to.md>` exits 0 (PASS) — the construction conforms.
- `npm run i18n:merge` exits 0 with no collision errors.
- `npm run build` RC=0 and the merged assets appear in the dist under `assets/i18n/`.
- Behavior-gate (UI shows translations, toggle switches language) belongs to the page/showcase.

## how it is invoked (orchestrator role)
This is the ENGINEERING step of the i18n pipeline; invoked by
`orchestrate-create-design-system-element` with an i18n scope, or directly when a new app
instance needs translations. Adding a page's translations is NOT a how-to invocation — the page
owner creates `page/i18n/{en,es}.json` and runs the merge.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
