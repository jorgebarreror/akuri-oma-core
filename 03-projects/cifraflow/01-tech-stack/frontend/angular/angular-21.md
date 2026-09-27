---
file: angular-21.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: ANGULAR_21
summary: Fill this form to produce a conforming tech-stack artifact.
category: angular
scope: the angular specification
---

# Tech-Stack — Angular 21 (frontend platform)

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

WRITE INFO: > File: 01-tech-stack/frontend/angular/angular-21.md
> Produced by: how-to-write-a-tech-stack.template.md
> Level: L3

Fill this form to produce a conforming tech-stack artifact.

## Fields

1. **technology** — the implementation actually used
   - `frontend.angular.platform` — Angular, the web framework of the CifraFlow platform workspace
     (multi-project: admin/user/play/marketing/elearning + shared library).

2. **major-version** — real version read from the repo
   - 21 — `@angular/core ^21.2.7` in `cifraflow-platform/package.json`.

3. **layer** — persistence | backend | frontend
   - frontend.

4. **scope-role** — what this technology is FOR
   - Builds every platform surface: admin console, user portal, play surface, marketing and
     e-learning. `cifraflow-shared` holds the design system, the api-sdk (orval-generated) and
     shared layouts. Folds the utility libraries used there (primeng, lucide, tailwind-4).

5. **capabilities** — what features may rely on it providing
   - Lazy-routed feature pages per project, app-level singletons (core), shared design system
     (primeng/lucide/tailwind), the api-sdk as the ONLY backend contact, PWA/standalone surfaces.

6. **depends-on** — dependency registry
   - `backend.nestjs.api` (via `library.orval` generated api-sdk); `library.primeng`,
     `library.lucide`, `library.tailwindcss` (folded in).

7. **canonical-files** — the technology-native file inventory (whitelist)
   - `angular.json`, `package.json`, `tsconfig*.json`, `src/main.ts`, `orval.config.ts`.

8. **compliance** — the rule bricks that govern this tech, grouped per layer
   - frontend: canonical-files, project-per-surface, shared-lib-only (design + api-sdk),
     api-sdk-only-backend-contact, layouts in shared.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
