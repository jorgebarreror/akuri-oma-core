---
file: api-sdk-only-contact.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: API_SDK_ONLY_CONTACT
summary: Pages must talk to the backend, but allowing every page to craft `HttpClient` calls
category: module
---

# AI-04 api-sdk Only Contact — Implementation Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Pages must talk to the backend, but allowing every page to craft `HttpClient` calls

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

WRITE INFO: > Level L4 · Arena A3 · Governs `invesnetwork-shared/src/lib/api-sdk` + `shared/core/api-config.token.ts` · Type: implementation

## Problem

Pages must talk to the backend, but allowing every page to craft `HttpClient` calls
means: duplicated base-URL/config, hand-written DTOs that drift from the OpenAPI
contract, no type safety, and N direct connections to backend entities. Akuri-OMA
requires a **single unique backend connection** and no direct connections from pages
to other entities/screens.

## When to use it

Every page/data service that reads or writes backend data. This is the mandatory
frontend egress rule: *"Pages access the backend ONLY through the api-sdk — no raw
HttpClient in pages"* (`source-layout.md` frontend rule 1).

## Solution / implementation in this stack

**One generated, typed client per backend, plus one config token; pages call it
through their data service (AI-03).**

**1. The generated client** lives in the shared library `invesnetwork-shared/src/lib/api-sdk/`
(orval-generated from the backend OpenAPI — `openapi-baseline.json` at the workspace root):

```
projects/invesnetwork-shared/src/lib/api-sdk/
  contract.ts        ← typed DTOs
  endpoints/         ← one <domain>.service.ts per backend controller group
  model/             ← response/request models
  index.ts           ← barrel
```

**2. The config token** `shared/core/api-config.token.ts`:

```ts
export const API_BASE_URL = new InjectionToken<string>('API_BASE_URL');
```

provided once in `app.config.ts`: `{ provide: API_BASE_URL, useValue: environment.nestUrl }`.

**3. The interceptor chain** (`app.config.ts`, `provideHttpClient(withFetch(), withInterceptors([…]))`):
- `baseUrlInterceptor` (`shared/core/interceptors/base-url.interceptor.ts`) — injects `API_BASE_URL`.
- `authInterceptor` (`core/interceptors/auth.interceptor.ts`) — bearer/credentials.
- `networkInterceptor` (`core/interceptors/network.interceptor.ts`) — online/offline state.
- `languageInterceptor` (`core/i18n/language.interceptor.ts`) — locale header.

The ONLY raw HTTP entry points are these four core interceptors; everything else uses
the sdk services.

**4. Pages connect through their data service** (AI-03): `business/data/*.data.service.ts`
injects the sdk services and exposes typed methods; the page state consumes them.
The sdk itself is imported via the `@shared/api-sdk` alias (workspace `tsconfig` paths).

Invariants (MUST):
1. No `HttpClient`/`fetch`/`axios` outside `core/` interceptors — pages/data services
   use the sdk services only.
2. The sdk is generated, not hand-written; a regeneration (`orval`) keeps it in sync
   with the backend contract (`api-sdk-freshness` rule).
3. `core`, `api-sdk`, `design` and `layouts` MUST NOT depend on `modules` (no upward
   dependency) — `source-layout.md`.
4. Backend entities are reached by sdk endpoint services, never by "connecting"
   page-to-page or screen-to-entity (the frontend has exactly one backend contact).
5. Offline/queued writes (e.g. `shared/services/offline-queue.service.ts`) still egress
   through the sdk contract; they do not open a second channel.

## Out of scope / limits

- Generating/regenerating the sdk is `how-to-create-api-sdk` / `how-to-populate-api-sdk`
  (A2 `04-state-and-api-sdk`), not this doc.
- The state pattern (who triggers the load) is `api-sdk-state-pattern` /
  `api-sdk-load-post-pattern` (AI-03 state owns PRIMARY LOAD).
- Cross-service egress on the backend (BFF-only-egress rule) is a backend concern.

## Deterministic gate and status

- `api-sdk-only-contact` (A2 rule, `akuri-market/…/04-state-and-api-sdk/rules/`) +
  `api-sdk-freshness` (sdk matches the backend baseline) — verified by the instance
  `deterministic/check.py`.
- A2 reference how-tos: `how-to-connect-data-service`, `how-to-post-to-backend`.
- **Status:** ✅ in use — sdk in `invesnetwork-shared/src/lib/api-sdk/`, wired in
  `app.config.ts` with the four core interceptors.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
