---
file: nestjs.md
doc-type: INSTANCE
level: L4
area: A2
position: 1
title: NESTJS
summary: The integrated InvesNetwork backend (NestJS 11 API), one backend for the whole ecosystem.
layer: backend
technology: nestjs
instance: The integrated InvesNetwork backend (NestJS 11 API), one backend for the whole ecosystem.
repo-location: invesnetwork-backend/ in invesnetwork-monorepo/.
path: invesnetwork-backend/
entry-point: invesnetwork-backend/src/main.ts.
status: production
ruleset: [invesnetwork-angular-page]
---

# Instance Pool — invesnetwork-backend (NestJS — REAL)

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

WRITE INFO: > File: 02-instance-pool/backend/nestjs.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4
> **Role: PRODUCTION backend.** The sandbox backend is `invesback` (see `backend/invesback.md`).
> This doc is the real integrated backend `invesnetwork-backend`.

## Fields

1. **instance** — ONE concrete deployment of the technology in the repo
   - The integrated InvesNetwork backend (NestJS 11 API), one backend for the whole ecosystem.
     This is the PRODUCTION backend; persistence via Data Connect (`persistence.dataconnect`).

2. **repo-location** — where it lives
   - `invesnetwork-backend/` in `invesnetwork-monorepo/`.

3. **entry-point** — its entry point / main
   - `invesnetwork-backend/src/main.ts`.

4. **naming** — how it is named in code, scripts, config
   - `invesnetwork-backend` in `pnpm-workspace.yaml`; scripts `dev`/`build`/`start` in its `package.json`; NestJS module per supradomain (`src/` grouped by domain).

5. **version-reality** — declared version matches the real one
   - `@nestjs/core ^11.0.1` matches tech-stack `backend/nestjs/nestjs-11.md` (L3).

6. **independent-core** — confirms it is an independent core
   - Yes — single independent backend core; all products consume it via the API.

## Data Connect emulator (local dev)

- **Firebase project**: `invesnetwork-development`.
- **Config**: `firebase.json` (`emulators.dataconnect`) — port **10400**, `postgresPort` **5434**,
  `dataDir` `dataconnect/.dataconnect/pgliteData`, hub port **4401**.
- **Postgres mode**: embedded **pglite** (no `FIREBASE_DATACONNECT_POSTGRESQL_STRING` set), isolated
  from any Cloud SQL. Schema is compiled from `dataconnect/schema/` on every start (DDL applied
  automatically; no pending migration queue).
- **Start**: `firebase emulators:start --only dataconnect --project invesnetwork-development` from
  `invesnetwork-backend/`. Backend connects via `DATA_CONNECT_EMULATOR_HOST=localhost:10400`
  (`.env.local`).

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
