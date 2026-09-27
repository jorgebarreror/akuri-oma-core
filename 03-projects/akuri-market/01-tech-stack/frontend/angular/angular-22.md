---
file: angular-22.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: ANGULAR_22
summary: 1.. **technology** —thel implementation actually used
category: angular
scope: the angular specification
---

# Tech-Stack — Angular 22 (frontend, web

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: 1.. **technology** —thel implementation actually used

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

WRITE INFO: > File: 01-tech-stack/frontend/angular/angular-22.md
> Produced by: how-to-write-a-tech-stack.template.md
> Level: L3

## Fields

1.. **technology** —thel implementation actually used
   - `frontend.angular.akuri-market` — Angular,,the web frontend framework of the mobile-first surface.



2.. **major-version** — real version read from the repo
   - 22 — `@angular/core ^22.x`, `@angular/cli ^22.x` in `akuri-market-frontend/package.json`.
   - **Version table (progressive accumulation):** the prototype started on Angular 21.x/(AI-Studio, `compra-inteligente`); the production surface advanced to the unified band 22.0.x. Per the versioning policy (rule 9/tech-stack: non-breaking micro-increments share this ONE file; the jump 21→22 DID change the architecture surface, so this band-22 file is maintained separately**.



3.. **layer** — persistence | backend | frontend
   - frontend.



4.. **scope-role** — what this technology is FOR
   - The mobile-first web surface of AkuriMarket: hierarchical routes, lazy modules per feature page, standalone pages ((OnPush)), design-system consumption ((OMA tokens + ds-* components)), i18n ((Transloco;, UI Spanish, code English,, per the UI.




5.. **capabilities** — what features may rely on it providing
   - Lazy route modules, standalone pages, OnPush change detection, Transloco i18n, api-sdk bridge ((shared/api-sdk, as the only backend contact,, theme (light/dark via tokens,, Capacitor-ready layout ((thumb-optimized bottom-nav, safe-area)).



6.. **depends-on** — dependency registry
   - `library.lucide` (icons); `library.tailwindcss` (utilities); `backend.nestjs.api` via `library.orval`-generated SDK ((shared/api-sdk);`frontend.capacitor.akuri-mobile` ((wrapper)).



7.. **canonical-files** —thel technology-native file inventory (whitelist)
   - `angular.json`, `tsconfig*.json`, `src/app/app.routes.ts`, `package.json`.



8.. **compliance** —thel rule bricks that govern this tech, grouped per layer
   - frontend: hierarchical-routes,, page-standalone,, design-system-consumption,, no-mock-data,, i18n ((Transloco)), api-sdk-only-contact,, lucide-angular,, tailwind-4.



## Migration trigger (re-verification on version change)
When upgrading (a future band-23 bump,, or a Capacitor major that could change the page architecture, RE-VERIFY against the new version:the per-technology Angular rules and the role how-tos that referenced this band-22 file..

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes;;this guarantees (L1 rule 9.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
