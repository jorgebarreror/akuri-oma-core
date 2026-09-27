---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: README
summary: This pool records the CONCRETE deployment of each declared technology (L3 tech-stack) in the
---

# Instance Pool — InvesNetwork Ecosystem

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: This pool records the CONCRETE deployment of each declared technology (L3 tech-stack) in the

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

WRITE INFO: > File: 02-instance-pool/README.md
> Produced by: how-to-write-a-instance-pool.template.md (index; per-tech docs in the folders)
> Level: L4 — the real code instances of each technology, organized by physical layer; where they live, how they are named, their entry points.

This pool records the CONCRETE deployment of each declared technology (L3 tech-stack) in the
monorepo `invesnetwork-monorepo/`. Coherence: each instance doc matches the real repo. Every
referenced instance doc exists and passes its deterministic gate (run
`/AKURI/AKURI-OMA/akuri-oma-system/02-how-to/how-to-write-a-instance-pool/deterministic/check.py <doc>`).

## The ACTIVE instances (the only ones in use)

### persistence
- **sqlite-prisma (SANDBOX)** — see `persistence/sqlite-prisma.md`. SQLite + Prisma ORM, the
  relational store of the `invesback` sandbox; location `invesback/prisma/`; sandbox-only, never production.
- **dataconnect (REAL)** — see `persistence/dataconnect.md`. Firebase Data Connect, the operational
  relational DB of the ecosystem; location `invesnetwork-backend/dataconnect/`;
  identity `invesnetwork-service`.

### backend
Two NestJS instances (independent cores, no import layer between them):
- **invesback (SANDBOX)** — see `backend/invesback.md`. Location `invesback/`; entry `src/main.ts`;
  methodology test-bed; persistence `invesback/prisma/` (SQLite via Prisma ORM — sandbox store).
- **invesnetwork-backend (REAL)** — see `backend/nestjs.md`. Location `invesnetwork-backend/`;
  entry `src/main.ts`; the production API for the whole ecosystem; persistence via Data Connect.

### frontend
Three instances (independent cores):
- **invesnetwork-platform (SANDBOX)** — see `frontend/angular.md`. Location `invesnetwork-platform/`; standalone Angular
  design-system + showcase + IMS pages; talks to `invesback` via its api-sdk.
- **invesnetwork-platform (REAL)** — see `frontend/invesnetwork-platform.md`. Location
  `invesnetwork-platform/`; multi-app Angular workspace (`projects/invesnetwork[-admin|-public|-legal|-seed|-design|-shared]`);
  talks to `invesnetwork-backend` via its api-sdk.
- **invesnetwork-capacitor (REAL)** — see `frontend/capacitor.md`. Location `invesnetwork-capacitor/`;
  Capacitor native wrappers around the Angular web surfaces
  (`invesnetwork-mobile`, `invesnetwork-public-mobile`, `invesnetwork-legal-mobile`).

### documentation (REAL)
- **invesnetwork-documentation (REAL)** — see `documentation/invesnetwork-documentation.md`.
  Location `invesnetwork-documentation/`; product/DTA docs + project documentation.

## Deprecated / legacy (NOT active — kept, not deleted)

The monorepo `invesnetwork-monorepo/.deprecated/` holds all legacy/obsolete instances and files.
They are NOT used, NOT part of the pool, and are kept only for reference. These instance docs
reflect legacy instances that are no longer active:

- `persistence/firestore.md` — DEPRECATED (legacy Firestore usage).
- `persistence/capacitor-storage.md` — DEPRECATED (legacy device-local storage).
- `frontend/flutter.md` — DEPRECATED (legacy Flutter mobile apps).

## Change rule

Adding/renaming/removing any instance requires re-validating every feature that references
it (`used-by` is the impact index). When an instance doc is added/edited, re-run its
deterministic gate.

## Sandbox isolation (persistence policy — MUST)

The `invesback` sandbox MUST keep the real ecosystem data untouched. Therefore:

- `invesback` NEVER connects to `persistence.dataconnect` (the production instance) — it would
  alter real data.
- The sandbox's ONLY relational persistence is `persistence.sqlite-prisma` (SQLite file +
  Prisma ORM, `invesback/prisma/`); it runs "as real as possible" against a real DB engine
  without touching production.
- Any adapter written inside `invesback` for a repository port targets the sandbox store
  (Prisma/SQLite) or an in-memory fake — NEVER a Data Connect adapter that writes to the
  ecosystem DB.
- The full backend (`invesnetwork-backend`) is the one that owns the production adapters
  (Data Connect, Firestore, Cloud Storage).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
