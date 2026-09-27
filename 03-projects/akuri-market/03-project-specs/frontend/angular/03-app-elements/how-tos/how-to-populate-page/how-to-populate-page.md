---
file: how-to-populate-page.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_POPULATE_PAGE
summary: Produce a page that shows REAL data from akuri-back (no mock): the page's data service calls
---

# How-To — Populate Page (engineering: functional page using api-sdk + design-system)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Produce a page that shows REAL data from akuri-back (no mock): the page's data service calls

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

WRITE INFO: > File: 03-project-specs/frontend/angular/03-app-elements/how-tos/how-to-populate-page/how-to-populate-page.md
> Constructs: the FUNCTIONAL page under `src/modules/<name>/` — filling the OMA skeleton
> (orchestrator + integrator + dumb sections) with real behavior: the DATA SERVICE calls an
> akuri-back operation through the api-sdk, the STATE SERVICE exposes the result, the dumb
> SECTIONS render it with design-system components + tokens + Tailwind utilities. PHASE B ONLY
> (engineering).
> This how-to is a **CONSTRUCTOR**: probabilistic description + deterministic builder
> (`deterministic/build.py`).
> Lifecycle: the ENGINEERING step of a page element. Runs after `how-to-create-page`.

## purpose
Produce a page that shows REAL data from akuri-back (no mock): the page's data service calls
an akuri-back operation through the api-sdk, the state service holds the result, and the dumb
sections render it with the design system. This is the functionality gate of the whole
akuri-front mechanism.

## architecture (what to build — the engineering)
```
src/modules/<name>/
  <name>.page.ts                  # (pre-existing) ORCHESTRATOR: providers + metadata
  <name>.routes.ts                # (pre-existing) lazy route
  business/
    data/<name>.data.service.ts   # THE ONLY backend contact: calls api-sdk, returns typed data
    models/<name>.model.ts        # typed contracts (pre-existing)
    state/<name>.state.service.ts # signals seeded from the data service
  integrators/
    <name>-universal.integrator.ts# (pre-existing) composes rows/sections, places sections
    index.ts
  sections/
    <name>-<section>.section.ts   # DUMB sections: read state, render only
    index.ts
  index.ts                        # (pre-existing barrel)
```

## engineering (how it connects — at this level)
- The DATA SERVICE imports ONLY the api-sdk (`@shared/api-sdk`) — NO raw `HttpClient`, NO
  direct URL (api-sdk-only-contact rule). — MUST
- The STATE SERVICE consumes the data service and exposes signals; the INTEGRATOR and SECTIONS
WRITE INFO:   read the signals. Sections NEVER call the data service or the api-sdk. — MUST
- Rendering uses design-system components/tokens + Tailwind utilities (design-system-consumption
  + styling-css-tailwind rules). — MUST
- The route is lazy-loaded (pre-existing skeleton wiring). — MUST
- The page is standalone + OnPush. — MUST
- The page does NOT reference any layout (page contract: deployable in ANY layout). — MUST
- No mock data: the page shows what akuri-back returns (api-sdk-only-contact). — MUST

## preconditions (conditions of entry — ALL must hold or this does NOT run)
- `--root` / `--instance` / `--app-root` known and valid: the instance and its app-shell
  (where core/modules/shared and app.routes.ts live, e.g. `src/app`) are INPUT DATA decided by
  the orchestrator — a how-to never assumes an instance or its internal layout. — MUST
- The page SKELETON exists (`src/modules/<page>/` with orchestrator + integrator + sections +
  route wired in app.routes.ts). — MUST
- The api-sdk GENERATED client exists (`src/shared/api-sdk/generated/` populated). — MUST
- The design-system exists (`tokens/index.css` + `components/index.ts` populated). — MUST
- akuri-back is running (the page calls it at runtime). — MUST
- `--page` (kebab) is valid. — MUST

## steps
1. Run the deterministic builder: `python3 deterministic/build.py --root <monorepo> --instance <name> --app-root <app-shell> --page <kebab>`.

   It fills the skeleton: data service calls the api-sdk operation, state service exposes
   the result, sections render it (idempotent, non-destructive).

2. Verify: data service imports the api-sdk; state service consumes it; sections read state.

3. `npm run build` (RC=0), then the orchestrator boot-probe hits the page route.

## gate (engineering gate)
- The deterministic builder exits 0 (verifies skeleton + sdk + design-system, never guesses).
- The page conforms to the OMA page contract: api-sdk contact ONLY in the data service,
  sections render-only, no layout reference, valid minimum (body-container + one section). — MUST
- `npm run build` RC=0, and the running dev server answers the page route.

- Behavior-gate: the page renders data returned by akuri-back through the api-sdk (the functional
  proof), verified by the orchestrator's boot probe.

## how it is invoked (orchestrator role)
This how-to is the FUNCTIONALITY step of `orchestrate-create-page` (Phase B) and the proof
that the instance wiring (api-sdk + design-system + tailwind) works against the real akuri-back sandbox.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
