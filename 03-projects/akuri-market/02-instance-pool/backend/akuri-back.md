---
file: akuri-back.md
doc-type: INSTANCE
level: L4
area: A2
position: 1
title: AKURI_BACK
summary: The AkuriMarket sandbox backend (NestJS 11), the methodology test-bed mirroring the integrated
layer: backend
technology: nestjs
instance: The AkuriMarket sandbox backend (NestJS 11), the methodology test-bed mirroring the integrated
repo-location: akuri-back/ in akuri-market-monorepo/.
path: akuri-back/
entry-point: akuri-back/src/main.ts (sandbox port).
status: declared
ruleset: [nestjs-module]
---

# Instance Pool — akuri-back (backend, sandbox)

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

WRITE INFO: > File: 02-instance-pool/backend/akuri-back.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4

## Fields

1. **instance** — ONE concrete deployment of the technology in the repo
   - The AkuriMarket sandbox backend (NestJS 11), the methodology test-bed mirroring the integrated
     backend against an isolated SQLite/Prisma store.

2. **repo-location** — where it lives
   - `akuri-back/` in `akuri-market-monorepo/`.

3. **entry-point** — its entry point / main
   - `akuri-back/src/main.ts` (sandbox port).

4. **naming** — how it is named in code, scripts, config
   - `akuri-back` in `pnpm-workspace.yaml`; scripts `dev`/`build`/`start` in its `package.json`; modules under `src/modules/<supradomain>/<name>/`.

5. **version-reality** — declared version matches the real one
   - `@nestjs/core ^11.x` matches tech-stack `backend/nestjs/nestjs-11.md` (L3); `@prisma/client ^6.x` matches `persistence/sqlite-prisma`.

6. **independent-core** — confirms it is an independent core
   - Yes — a distinct sandbox core, isolated from production (SQLite/Prisma only; NEVER Data Connect/Firestore).

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
