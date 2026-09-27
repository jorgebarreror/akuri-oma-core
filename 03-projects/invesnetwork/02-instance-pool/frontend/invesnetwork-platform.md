---
file: invesnetwork-platform.md
doc-type: INSTANCE
level: L4
area: A2
position: 1
title: INVESNETWORK_PLATFORM
summary: the PRODUCTION Angular workspace of the ecosystem: a multi-app workspace
layer: frontend
technology: angular
instance: the PRODUCTION Angular workspace of the ecosystem: a multi-app workspace
repo-location: invesnetwork-monorepo/invesnetwork-platform/ (standalone Angular workspace).
path: invesnetwork-platform/projects/
entry-point: invesnetwork-platform/angular.json (workspace config); bootstrap
status: production
ruleset: [angular-page, invesnetwork-angular-page]
---

# Instance Pool — invesnetwork-platform (frontend, Angular web — REAL)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: 1. **instance** — the PRODUCTION Angular workspace of the ecosystem: a multi-app workspace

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

WRITE INFO: > File: 02-instance-pool/frontend/invesnetwork-platform.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4
> **Role: PRODUCTION frontend.** This doc is the multi-app Angular workspace `invesnetwork-platform` —
> the only frontend. The former sandbox `invesfront` is retired (2026-09-12).

## Fields

1. **instance** — the PRODUCTION Angular workspace of the ecosystem: a multi-app workspace
   (`invesnetwork-platform`) hosting the real product surfaces as separate projects. It is the
   frontend that talks to the real backend `invesnetwork-backend` through the generated api-sdk.
   (`frontend.angular.<app>` in the L3 stack.)

2. **repo-location** — `invesnetwork-monorepo/invesnetwork-platform/` (standalone Angular workspace).
   Apps under `projects/`: `invesnetwork` (main surface), plus `invesnetwork-admin`,
   `invesnetwork-public`, `invesnetwork-legal`, `invesnetwork-seed`, `invesnetwork-design`,
   `invesnetwork-shared` (shared lib).

3. **entry-point** — `invesnetwork-platform/angular.json` (workspace config); bootstrap
   `projects/invesnetwork/src/main.ts`; app routes `projects/invesnetwork/src/app/app.routes.ts`;
   shared code under `projects/invesnetwork-shared/src/lib/`.

4. **naming** — workspace `invesnetwork-platform` (name in `package.json`, version `1.0.107`);
   apps named `invesnetwork[-admin|-public|-legal|-seed|-design|-shared]`; shared lib
   `invesnetwork-shared`.

5. **version-reality** — declared `@angular/core ^22.1.5` / `@angular/cli ^22.1.5` matches the
   real workspace (`invesnetwork-platform/package.json`); band 22 matches tech-stack
   `frontend/angular/angular-22.md` (L3).

6. **independent-core** — yes: the platform is an independent frontend core. It consumes the real
   backend `invesnetwork-backend` via the api-sdk; the design system lives under
   `projects/invesnetwork/src/app/shared/design`.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
