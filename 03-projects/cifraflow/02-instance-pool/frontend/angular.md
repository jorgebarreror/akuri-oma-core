---
file: angular.md
doc-type: INSTANCE
level: L4
area: A2
position: 1
title: ANGULAR
summary: The CifraFlow platform workspace (Angular 21), one multi-project workspace for all platform
layer: frontend
technology: angular
instance: The CifraFlow platform workspace (Angular 21), one multi-project workspace for all platform
repo-location: cifraflow-platform/ in cifraflow-monorepo/.
path: cifraflow-platform/
entry-point: cifraflow-platform/angular.json (multi-project workspace); per-project src/main.ts.
status: production
ruleset: [angular-page]
---

# Instance Pool — cifraflow-platform (Angular — REAL)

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
   - The CifraFlow platform workspace (Angular 21), one multi-project workspace for all platform
     surfaces (admin, user, play, marketing, elearning) + shared library.

2. **repo-location** — where it lives
   - `cifraflow-platform/` in `cifraflow-monorepo/`.

3. **entry-point** — its entry point / main
   - `cifraflow-platform/angular.json` (multi-project workspace); per-project `src/main.ts`.

4. **naming** — how it is named in code, scripts, config
   - `cifraflow-platform`; projects `cifraflow-admin`, `cifraflow-user`, `cifraflow-play`,
     `cifraflow-marketing`, `cifraflow-elearning`, `cifraflow-shared` (shared lib: design system +
     api-sdk); `orval.config.ts` (SDK generation from the backend OpenAPI).

5. **version-reality** — declared version matches the real one
   - `@angular/core ^21.2.7` matches tech-stack `frontend/angular/angular-21.md` (L3).

6. **independent-core** — confirms it is an independent core
   - Yes — single independent frontend workspace; every surface is a deployable project; shared
     code only in `cifraflow-shared`.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
