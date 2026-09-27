---
file: angular-22.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: ANGULAR_22
summary: Fill this form to produce a conforming tech-stack artifact.
category: angular
scope: the angular specification
---

# Tech-Stack — Angular 22 (frontend, web)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Fill this form to produce a conforming tech-stack artifact.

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

Fill this form to produce a conforming tech-stack artifact.

## Fields

1. **technology** — the implementation actually used
   - `frontend.angular.<app>` — Angular, the web frontend framework. App instances: `invesnetwork` (main), `admin`, `public`, `legal`, `seed`, plus the shared lib.

2. **major-version** — real version read from the repo
   - 22 — `@angular/core ^22.0.8`, `@angular/cli ^22.0.8` in `invesnetwork-platform/package.json`.
   - **Version table (progressive accumulation):** the project started on Angular 21.5.x (legacy
     prototypes under `/code/old/extract/`) and advanced over micro-versions → current unified band 22.0.x.
 Per the versioning policy (rule 9/tech-stack): non-breaking micro-increments share
 this ONE file; they do NOT create new files. The jump 21 major → 22 major DID change the
 architecture surface, so this band-22 file is maintained separately from the legacy 21 docs.

3. **layer** — persistence | backend | frontend
   - frontend.

4. **scope-role** — what this technology is FOR
   - Web surfaces of the ecosystem apps: hierarchical routes, lazy modules per product, standalone pages (OnPush), design-system consumption, i18n.

5. **capabilities** — what features may rely on it providing
   - Lazy route modules, standalone pages, OnPush change detection, Transloco i18n (per page), api-sdk bridge (invesnetwork-shared) as the only backend contact.

6. **depends-on** — dependency registry
   - `library.primeng` (complex UI); `library.lucide` (icons); `library.tailwindcss` (utilities); `backend.nestjs.api` via `library.orval`-generated SDK (invesnetwork-shared/api-sdk); `frontend.angular.shared-lib`.

7. **canonical-files** — the technology-native file inventory (whitelist)
   - `angular.json`, `ttsconfig*.json`, `src/app/app.routes.ts`, per-app `package.json`.

8. **compliance** — the rule bricks that govern this tech, grouped per layer
   - frontend: hierarchical-routes, page-standalone, design-system-consumption, no-mock-data, i18n (Transloco).

## Migration trigger (re-verification on version change)

When upgrading (e.g. a future band-23 bump, or a Capacitor major that could change
the page architecture), RE-VERIFY against the new version: the per-technology Angular rules
(hierarchical-routes, page-standalone, design-system-consumption, no-mock-data, i18n) and the
role how-tos (how-to-make-a-page / how-to-make-a-module) that referenced this band-22 file.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
