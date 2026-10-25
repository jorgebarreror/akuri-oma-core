---
file: module-philosophy.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: MODULE_PHILOSOPHY
summary: >-
  In a large single-repo Angular app, "module" is ambiguous: it can mean a lazy-loaded
category: module
---

# AI-01 Module Philosophy — Implementation Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: In a large single-repo Angular app, "module" is ambiguous: it can mean a lazy-loaded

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

WRITE INFO: > Level L4 · Arena A3 · Governs `projects/invesnetwork/src/app/modules/*` · Type: implementation

## Problem

In a large single-repo Angular app, "module" is ambiguous: it can mean a lazy-loaded
feature area, a library, a package, or a domain folder. Without a single definition,
the frontend drifts into a mix of page folders, library code and domain logic placed
in unpredictable locations, breaking the layout contract of
`projects/invesnetwork/00-manifest/source-layout.md` (frontend rules).

## When to use it

Apply to every feature area that owns one or more pages behind a UI route. A module
is created when a product slice spans more than one page, OR when a single page needs
a clear boundary around its sections/business/state.

## Solution / implementation in this stack

**A frontend module = a group of feature pages + its routes file. Nothing else.**
It has NO business logic of its own (pages do), NO design-system code (that lives in
`shared/design`), NO backend client (that is the api-sdk). It is the frontend
equivalent of a route scope, not of a backend NestJS module.

Real A3 structure (`projects/invesnetwork/src/app/modules/`):

```
modules/
  auth/                     ← module group (its own routes file)
  invesadmin/  invesagent/  invesbase/  invesbiz/  invescapital/
  invesconnect/ invesflow/  invesinspect/ invesmarket/ invespassport/
  invespublic/ invesrental/ invesseed/  investask/  invesvalue/
  <module>/
    <module>.routes.ts      ← lazy Routes for every page in the group
    pages/                  ← one folder per feature page (see AI-03)
```

Concrete example — `modules/invespassport/`:
- `passport.routes.ts` exports `PASSPORT_ROUTES` (lazy `loadComponent` per page).
- `pages/passport-launcher/`, `pages/passport-credentials/`, `pages/passport-profile-settings/`, …
  one folder per screen.

Invariants (MUST):
1. A module only contains `pages/` and `<module>.routes.ts` at its root.
2. `pages/` never import another module's `pages/` folder directly (cross-module
   reuse goes through `shared/` or the api-sdk; see AI-04).
3. Modules never place code in `core/` or `shared/`; those are single-instance and
   shared, and MUST NOT depend on modules (no upward dependency) — `source-layout.md`.
4. Feature logic lives in the page's `business/{data,models,state}` (AI-03), never in
   the routes file or in `shared/`.

This mirrors the backend/frontend distinction: "Backend and frontend use the SAME
folder names but with DIFFERENT semantics" (`source-layout.md` §3): `modules/` = business
slices grouped by business supradomain (backend) vs feature pages grouped by UI route
(frontend).

## Out of scope / limits

- Domain/backend module semantics (NestJS) are NOT replicated in the frontend; do not
  mirror the backend module tree (`source-layout.md`: frontend does NOT mirror backend
  structure).
- Cross-module backend calls are a backend concern (outbox/saga/workflow engines), not
  this pattern.

## Deterministic gate and status

- Module structure audit: `angular-akuri-oma-module/how-to/how-to-create-module` + its
  `tools/` checks; report via `how-to-report-audit`.
- Layout contract: A2 `source-layout.md` frontend rules (no upward dependency
  `core`/`api-sdk`/`design`/`layouts` → `modules`), enforced by the instance's
  `deterministic/check.py`.
- **Status:** ✅ in use — 17 modules under `projects/invesnetwork/src/app/modules/`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
