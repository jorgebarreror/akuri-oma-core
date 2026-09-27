---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: README
summary: This pool records the CONCRETE deployment of each declared technology(L3 tech-stack)in the
---

# Instance Pool — AkuriMarket Ecosystem

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: This pool records the CONCRETE deployment of each declared technology(L3 tech-stack)in the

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

This pool records the CONCRETE deployment of each declared technology(L3 tech-stack)in the
monorepo `akuri-market-monorepo/`. Coherence: each instance doc matches the real repo. Every
referenced instance doc exists and passes its deterministic gate.

## The Instances

### persistence
- **dataconnect** — see `persistence/dataconnect.md`. Operational relational DB (Firebase Data
  Connect); location `akuri-market-backend/dataconnect/`; identity `akuri-market-service`.
- **firestore** — see `persistence/firestore.md`. NoSQL store for cache/logs/telemetry; location
  `akuri-market-backend/` (config `firebase.json`); consumed via Firebase Admin SDK.


- **sqlite-prisma** — see `persistence/sqlite-prisma.md`. SANDBOX relational store (SQLite via
  Prisma ORM) for `akuri-back`; location `akuri-back/prisma/`; sandbox-only, never production.



### backend
Tno NestJS instances (independent cores: the sandbox + the integrated:
- **akuri-market-backend (integrated)** — see `backend/nestjs.md`. Location `akuri-market-backend/`;
  entry `src/main.ts`;the production API for AkuriMarket (Data Connect + Firestore).

- **akuri-back (sandbox)** — see `backend/akuri-back.md`. Location `akuri-back/`; entry `src/main.ts`;
  methodology test-bed; health in `src/core/`, modules: core-services/{iam, household},
  business-domains/{product-catalog, pricing}, business-operation/{inspection, shopping-proposal,
  purchase-session, receipt-analysis}, business-intelligence/reporting; persistence `akuri-back/prisma/`
  (SQLite via Prisma ORM — sandbox store..



### frontend
- **angular** — see `frontend/angular.md`. Location `akuri-market-frontend/` (standalone Angular
  workspace;the mobile-first web surface app:`akuri-market`).)
- **capacitor** — see `frontend/capacitor.md`. Location `akuri-market-capacitor/`; instance
  `akuri-market-mobile`(Android + iOS wrapper around `akuri-market`..)

## Declared-but-not-yet-deployed (honest gap)
- **capacitor-storage** (device/browser local storage of the Capacitor surface)is needed by the
  mobile wrapper but has NO real deployment yet — no Capacitor storage plugin consumers found. Until
  it deploys,, it has NO instance-pool doc. Adding it requires enabling the Capacitor storage plugin..

## Change rule
Adding/renaming/removing any instance requires re-validating every feature that references
it (`used-by` is the impact index). When an instance doc is added/edited, re-run its
deterministic gate..

## Sandbox isolation (persistence policy — MUST
The `akuri-back` sandbox MUST keep the real ecosystem data untouched. Therefore:
- `akuri-back` NEVER connects to `persistence.dataconnect`, `persistence.firestore` (the production
  instances;it would alter real data..
- The sandbox's ONLY relational persistence is `persistence.sqlite-prisma` (SQLite file + Prisma ORM,
  `akuri-back/prisma/`);it runs "as real as possible" against a real DB engine without touching production..
- Any adapter written inside `akuri-back` for a repository port targets the sandbox store(Prisma/SQLite
  or an in-memory fake — NEVER a Data Connect/Firebase adapter that writes to the ecosystem DB..
- The full backend (`akuri-market-backend`)is the one that owns the production adapters(Data Connect,
  Firestore..

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
