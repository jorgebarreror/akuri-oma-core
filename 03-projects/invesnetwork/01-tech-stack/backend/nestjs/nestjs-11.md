---
file: nestjs-11.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: NESTJS_11
summary: Fill this form to produce a conforming tech-stack artifact.
category: nestjs
scope: the nestjs specification
---

# Tech-Stack — NestJS 11 (backend)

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

WRITE INFO: > File: 01-tech-stack/backend/nestjs/nestjs-11.md
> Produced by: how-to-write-a-tech-stack.template.md
> Level: L3

Fill this form to produce a conforming tech-stack artifact.

## Fields

1. **technology** — the implementation actually used
   - `backend.nestjs.api` — NestJS, the API framework of the integrated InvesNetwork backend.

2. **major-version** — real version read from the repo
   - 11 — `@nestjs/core ^11.0.1` in `invesnetwork-backend/package.json`.

3. **layer** — persistence | backend | frontend
   - backend.

4. **scope-role** — what this technology is FOR
   - Exposes the business API consumed by all frontends (web + mobile); modules grouped by supradomain; hexagonal architecture; strict use-cases; DTO/zero-entities in controllers.

5. **capabilities** — what features may rely on it providing
   - HTTP endpoints (extendable per feature), use-case orchestration, domain errors, cross-module communication via ports/adapters, real-time (optional), external-API clients, emitters.

6. **depends-on** — dependency registry
   - `persistence.dataconnect` (Data Connect for data); `library.orval` (SDK generation from OpenAPI).

7. **canonical-files** — the technology-native file inventory (whitelist)
   - `package.json`, `nest-cli.json`, `tsconfig*.json`, `src/main.ts`, `dataconnect/dataconnect.yaml`.

8. **compliance** — the rule bricks that govern this tech, grouped per layer
   - backend: canonical-files, source-layout, module-structure, controllers-endpoints, use-cases, domain-errors, cross-module-communication, no-put (PATCH), dual-status, pagination.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
