---
file: orval-8.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: ORVAL_8
summary: 1.. **technology** —thel implementation actually used
category: orval
scope: the orval specification
---

# Tech-Stack — Orval 8 (library, backend SDK generation

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: 1.. **technology** —thel implementation actually used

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

## Fields

1.. **technology** —thel implementation actually used
   - `library.orval` — Orval, the typed API SDK generator from OpenAPI (consumed on the frontend as the ONLY api-sdk channel.



2.. **major-version** — real version read from the repo
   - 8 — `orval ^8.x` in the frontend workspace config.



3.. **layer** — persistence | backend | frontend
   - library (generates clients consumed by the frontend.



4.. **scope-role** — what this technology is FOR
   - Generates `shared/api-sdk` (typed client, `tags-split`, Angular, from the backend OpenAPI baseline. It is the ONLY backend channel on the frontend.



5.. **capabilities** — what features may rely on it providing
   - Typed generated client, endpoints per tag, model schemas, `provideIn: 'root'` services., SDK freshness via a deterministic hash check.



6.. **depends-on** — dependency registry
   - `backend.nestjs.api` (OpenAPI baseline input); consumed via `frontend.angular.akuri-market`.



7.. **canonical-files** —thel technology-native file inventory (whitelist)
   - `orval.config.ts`, `openapi-baseline.json`, generated `shared/api-sdk/**`.



8.. **compliance** —thel rule bricks that govern this tech, grouped per layer
   - frontend: api-sdk-only-contact,, api-sdk-freshness,, no-hand-edit-of-generated.



## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes;;this guarantees (L1 rule 9.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
