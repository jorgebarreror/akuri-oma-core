---
file: how-to-create-showcase.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_CREATE_SHOWCASE
summary: Produce a visible skeleton of the design showcase (routes, layout, empty pages folder) so the
---

# How-To — Create Showcase (architecture / skeleton inside the design folder)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Produce a visible skeleton of the design showcase (routes, layout, empty pages folder) so the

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

WRITE INFO: > File: 03-project-specs/frontend/angular/03-app-elements/how-tos/how-to-create-showcase/how-to-create-showcase.md
> Constructs: the `src/shared/design/showcase/` SKELETON — `showcase.routes.ts` (local lazy
> router), `layouts/showcase-layout/` (the layout: a page with a router-outlet inside the page
> container), and `showcase-pages/` with placeholder pages. PHASE A ONLY (architecture): the
> REAL example pages (components-showcase, tokens-showcase, typography-showcase) are the
> ENGINEERING of how-to-ds-populate (showcase section, Phase B).
> This how-to is a **CONSTRUCTOR**: probabilistic description + deterministic builder
> (`deterministic/build.py`).
> Lifecycle: STEP 6 of `orchestrate-create-angular-instance` (after design-system).

## purpose
Produce a visible skeleton of the design showcase (routes, layout, empty pages folder) so the
team sees where the gallery lives and the route is wired — WITHOUT any example page yet.

## architecture (what to build — the skeleton)
```
src/shared/design/showcase/
  showcase.routes.ts                      # local router: lazy layout parent + children per page
  layouts/showcase-layout/showcase-layout.ts  # the layout: a page with <router-outlet/> inside
                                              # the page container (ds-layout → ds-container)
  layouts/showcase-layout/index.ts        # layout barrel
  showcase-pages/                         # per-page modules (each with its own i18n/) — populated later
  index.ts                                # barrel
```

## engineering (how it connects — at this level)
- The showcase behaves as a MODULE that lives inside the design folder. It is registered as a
  lazy route (`showcase.routes.ts`) from `app.routes.ts`. — MUST
- The showcase ALWAYS has ONE layout (`showcase-layout`), which is a page like any other but with
  a `<router-outlet/>` inside the page container (`ds-layout` → `ds-container`). — MUST
- The local router (`showcase.routes.ts`) exposes a route for each built page, each embedded
  (child) within the layout defined right here. — MUST
- Showcase pages import ONLY from `shared/design` (design-system-consumption rule) and Tailwind
  utilities. — MUST (enforced at populate time)
- Static/sample data is ALLOWED here and ONLY here (showcase scope — it is an example surface).
  Functional pages under `modules/` NEVER use sample data (api-sdk-only-contact rule). — MUST
- No backend calls in the showcase. — MUST
- THIS how-to adds NO example page (no engineering); the real pages are
  how-to-ds-populate (showcase section). — MUST

## preconditions (conditions of entry — ALL must hold or this does NOT run)
- `--root` / `--instance` / `--app-root` known and valid: the instance and its app-shell
  (where core/modules/shared and app.routes.ts live, e.g. `src/app`) are INPUT DATA decided by
  the orchestrator — a how-to never assumes an instance or its internal layout. — MUST
- A bootstrapped + laid-out workspace exists (`src/shared/design/` present). — MUST
- The design-system exists (`tokens/index.css`, `components/index.ts` present). — MUST
- Routing is present (`app.routes.ts` from `ng new --routing`). — MUST

## steps
1. Run the deterministic builder: `python3 deterministic/build.py --root <monorepo> --instance <name> --app-root <app-shell>`.
   It creates the showcase skeleton (local router, layout with router-outlet, placeholder pages,
   barrels) idempotently and wires the lazy route into `app.routes.ts`. It adds NO example pages
   (skeleton only).
2. Verify: showcase.routes.ts + layout + placeholder pages present; route wired.
3. `npm run build` (RC=0).

## gate (engineering gate)
- The deterministic builder exits 0 (verifies root/instance/design-system, never guesses).
- `npm run build` RC=0.
- Behavior-gate (the gallery rendering in the browser) belongs to how-to-ds-populate
  (showcase section; Phase B).

## how it is invoked (orchestrator role)
This is the "create showcase skeleton" STEP of `orchestrate-create-angular-instance` (Phase A).
The real example pages are the ENGINEERING of how-to-ds-populate (Phase B).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
