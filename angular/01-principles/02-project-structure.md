---
file: 02-project-structure.md
doc-type: PRINCIPLES
level: L3
area: A2
position: 3
title: PRINCIPLE_PROJECT_STRUCTURE
summary: What goes in core/, modules/ and shared/ and why — the canonical layout that
  gives every artifact a home, with strict boundaries (single backend contact, design
  decoupled from logic, layouts wrapping modules).
---

# 02 — Project structure (`core`, `modules`, `shared`)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the canonical folder layout and the reason for each folder.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CANONICAL_LAYOUT (tree of decisions); ARCH_PATTERN=API_SDK_AS_SOLE_EGRESS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=ONE_FOLDER_PER_CONCERN.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > The three roots and the boundaries between them (real A3 evidence)

## The canonical layout

```
src/app/
  core/                 # APP-LEVEL SINGLETONS — one instance for the whole app
    config.ts           # app configuration
    guards/             # route guards (authGuard…)
    interceptors/       # HTTP interceptors (auth, network, base URL)
    i18n/               # transloco setup + language service
    icons/              # the icon provider (design-system icon sources)
    error/              # the global error handler
    services/           # app-wide services (e.g. working-memory.service.ts)
    state/              # app-wide state
    realtime/           # realtime transport
  modules/              # FEATURE modules — one folder per feature/page group
    auth/               # each module owns its <module>.routes.ts
    invesmarket/
    invespasstport/ ...
    welcome/            # a feature module: owns its welcome.routes.ts + pages/ (no loose router here)
  shared/               # REUSABLE building blocks
    api-sdk/            # the ONLY backend contact (typed client)
    design/             # the design system: tokens, theme.css, system, components, fonts
    layouts/            # app shells — the ONLY place that renders <router-outlet>
    pages/              # shared pages (e.g. not-found)
    ux/                 # shared UX pieces
```

## Why these three roots

| Root | Holds | The rule of thumb |
|---|---|---|
| **core/** | things there is exactly **one** of for the whole app (config, guards, interceptors, global error, i18n, app services/state) | *"Is there one for the entire app?"* → `core` |
| **modules/** | **features** (a functional area with its pages) | *"Is it a screen/feature the user navigates to?"* → `modules` |
| **shared/** | things **reused** across features (design system, api-sdk, layouts, shared UX/pages) | *"Is it reused by several features?"* → `shared` |

## The boundaries (why they matter)

1. **The backend is reached ONLY through `shared/api-sdk`.** No page and no feature calls
   raw HTTP; the typed client is the single door. This is why the page rule
   `no-http-client-in-page` exists.
2. **`shared/design` and `shared/layouts` do not depend on each other** (both may use
   `core`). The look and the shell are independent.
3. **Modules do not reach into each other.** Cross-feature needs go through `shared`.
4. **The logic never imports the design** and vice-versa (in a page, see doc 06): the two
   layers are decoupled.

## Evidence (real A3)

`invesnetwork-platform/projects/invesnetwork/src/app/` has exactly this shape: `core/`
(error, guards, i18n, icons, interceptors, realtime, services, state), `modules/`
(auth, invesmarket, invespasstport, …, `main.routes.ts`) and `shared/` (core, design,
layouts, pages, services, ux, vendor).

## Where this is enforced

`canonical-files` (the whitelist), `source-layout` (the canonical tree),
`logic-no-design-import`, `no-http-client-in-page`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the structure holds when every artifact is in its canonical folder and the four
boundaries above are respected.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
