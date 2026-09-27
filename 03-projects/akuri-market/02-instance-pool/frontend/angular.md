---
file: angular.md
doc-type: INSTANCE
level: L4
area: A2
position: 1
title: ANGULAR
summary: The AkuriMarket mobile-first web surface (Angular 22 standalone), a single app akuri-market.
layer: frontend
technology: angular
instance: The AkuriMarket mobile-first web surface (Angular 22 standalone), a single app akuri-market.
repo-location: akuri-market-frontend/ in akuri-market-monorepo/.
path: akuri-market-frontend/
entry-point: akuri-market-frontend/src/main.ts; routes in src/app/app.routes.ts.
status: declared
ruleset: [angular-page]
---

# Instance Pool — Angular (frontend, web)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: 1. **instance** — ONE concrete deployment of the technology in the repo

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

WRITE INFO: > File: 02-instance-pool/frontend/angular.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4

## Fields

1. **instance** — ONE concrete deployment of the technology in the repo
   - The AkuriMarket mobile-first web surface (Angular 22 standalone), a single app `akuri-market`.

2. **repo-location** — where it lives
   - `akuri-market-frontend/` in `akuri-market-monorepo/`.

3. **entry-point** — its entry point / main
   - `akuri-market-frontend/src/main.ts`; routes in `src/app/app.routes.ts`.

4. **naming** — how it is named in code, scripts, config
   - `akuri-market` in `pnpm-workspace.yaml`; scripts `dev`/`build`/`start` in its `package.json`; feature pages under `src/app/modules/<name>/`.

5. **version-reality** — declared version matches the real one
   - `@angular/core ^22.x` matches tech-stack `frontend/angular/angular-22.md` (L3).

6. **independent-core** — confirms it is an independent core
   - Yes — a standalone Angular workspace, independent from the Capacitor wrapper and the backend; consumes the backend ONLY through `shared/api-sdk`.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
