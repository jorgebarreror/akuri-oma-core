---
file: orval-8.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: ORVAL_8
summary: Fill this form to produce a conforming tech-stack artifact.
category: orval
scope: the orval specification
---

# Tech-Stack — Orval 8 (library, backend)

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

WRITE INFO: > File: 01-tech-stack/backend/orval/orval-8.md
> Produced by: how-to-write-a-tech-stack.template.md
> Level: L3

Fill this form to produce a conforming tech-stack artifact.

## Fields

1. **technology** — the implementation actually used
   - `library.orval` — Orval, an API SDK generation library (library; lives in the layer that uses it — backend, generating the client consumed by frontends). Real version `orval ^8.8.1` in `invesnetwork-platform/package.json`.

2. **major-version** — real version read from the repo
   - 8 — `orval ^8.8.1`. File named `orval-8.md`.

3. **layer** — persistence | backend | frontend
   - backend (generates the API SDK consumed by the frontends; it lives where the OpenAPI source is).

4. **scope-role** — what this technology is FOR
   - Generates the type-safe API SDK (the `api-sdk` bridge) from the backend OpenAPI spec, so pages/state never call HTTP directly.

5. **capabilities** — what features may rely on it providing
   - Generated clients, type-safe endpoints, axios/fetch adapters, per-domain generated SDK consumed by `frontend.angular.shared-lib`/`api-sdk`.

6. **depends-on** — dependency registry
   - `backend.nestjs.api` (OpenAPI source); consumed by `frontend.angular.*` via the shared api-sdk.

7. **canonical-files** — the technology-native file inventory (whitelist)
   - `orval.config.*`, generated SDK output, OpenAPI spec source.

8. **compliance** — the rule bricks that govern this tech, grouped per layer
   - backend/orval: orval-config, sdk-generation, api-sdk-bridge (only backend contact).

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
