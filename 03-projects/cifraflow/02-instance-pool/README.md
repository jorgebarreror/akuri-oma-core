---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: README
summary: This pool records the CONCRETE deployment of each declared technology (L3 tech-stack) in the
---

# Instance Pool — CifraFlow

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
monorepo `cifraflow-monorepo/`. Coherence: each instance doc matches the real repo. Every
referenced instance doc exists and passes its deterministic gate (run
`/AKURI/AKURI-OMA/akuri-oma-system/02-how-to/how-to-write-a-instance-pool/deterministic/check.py <doc>`).

## The ACTIVE instances (the only ones in use)

### persistence
- **dataconnect (REAL)** — see `persistence/dataconnect.md`. Firebase Data Connect, the operational
  relational DB of the platform; location `cifraflow-backend/dataconnect/`; identity
  `serviceId: "cifraflow-service"`; Cloud SQL instance `cifraflow-pg-sandbox`, database
  `cifraflow-database`.

### backend
One NestJS instance (the production API of the whole platform):
- **cifraflow-backend (REAL)** — see `backend/nestjs.md`. Location `cifraflow-backend/`;
  entry `src/main.ts`; the production API for the whole platform; persistence via Data Connect.

### frontend
- **cifraflow-platform (REAL)** — see `frontend/angular.md`. Location `cifraflow-platform/`;
  multi-app Angular workspace (`projects/cifraflow-[-admin|-user|-play|-marketing|-elearning|-shared]`);
  talks to `cifraflow-backend` via its api-sdk.
- **cifraflow-prototipo-completo-juego- (REAL)** — see `frontend/react-content.md`. Location
  `GAMES/cifraflow-prototipo-completo-juego-/`; reference external game app (Vite + React) that
  authenticates against the platform and transmits scores; hosted by the author.

### documentation (REAL)
- **cifraflow-docs (REAL)** — see `documentation/cifraflow-docs.md`. Location
  `cifraflow-docs/`; product/DTA docs (DISEÑO, ADMINISTRACION, ENDPOINT-DTO, FRONTEND-ANGULAR,
  BACKEND-NEST) + backend spec docs (`cifraflow-backend/docs/specification/`).

## Deprecated / legacy (NOT active — kept, not deleted)

The monorepo holds retired modules under `cifraflow-backend/src/modules/legacy/` (`content`,
`gaming-hub`, `play`). They are NOT wired in `src/app.module.ts`, NOT in `dataconnect.yaml`,
and are kept only for reference — superseded by `business-domains/gaming-core`.

## Change rule

Adding/renaming/removing any instance requires re-validating every feature that references
it (`used-by` is the impact index). When an instance doc is added/edited, re-run its
deterministic gate.

## Sandbox isolation (persistence policy — MUST)

- The emulator (`firebase emulators:start --only dataconnect --project cifraflow-development`) is the
  local development surface against the SAME schema, running on an embedded **pglite** Postgres
  (SQL Connect **9399**, postgres **5432**, hub **4400**; see `persistence/dataconnect.md`). The real
  Cloud SQL instance (`cifraflow-pg-sandbox`) is the deployed production surface and is NEVER used by
  the emulator.
- The backend switches via `USE_DATACONNECT_EMULATOR` (see `.env` / `dataconnect.service.ts`) and
  `DATA_CONNECT_EMULATOR_HOST=localhost:9399`.
- No production data may be mutated from a sandbox context; schema changes are applied through
  Data Connect deploys only.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
