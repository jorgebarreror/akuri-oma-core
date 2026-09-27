---
file: api-sdk-state-pattern.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: API_SDK_STATE_PATTERN
summary: The api-sdk is the ONLY backend contact (api-sdk-only-contact) AND it is confined to ONE
category: api-sdk-state-pattern
scope: the api-sdk-state-pattern specification
---

# Rule — api-sdk-state-pattern (state consumes data, never the sdk)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: The api-sdk is the ONLY backend contact (api-sdk-only-contact) AND it is confined to ONE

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

WRITE INFO: > File: 03-project-specs/frontend/angular/04-state-and-api-sdk/rules/api-sdk-state-pattern/api-sdk-state-pattern.md
> Level: L4 (per-technology) · Gate: connection-checker (wiring audit) · Kind: rule (boundary)

The api-sdk is the ONLY backend contact (api-sdk-only-contact) AND it is confined to ONE
place per page: the `business/data/*.data.service.ts`. The state service orchestrates the
page lifecycle by consuming the data service — never the api-sdk directly, never raw
HttpClient, never a hardcoded URL.

- The `state/*.state.service.ts` MUST import ONLY the page's data service (and page models);
  it MUST NOT import `api-sdk`, MUST NOT inject api-sdk services, and MUST NOT construct
  Observables itself (api-sdk-state-pattern). — MUST
- The `data/*.data.service.ts` is the page's SOLE backend contact: it injects the api-sdk
  services and exposes typed Observable/async methods to the state service (api-sdk-only-contact). — MUST
- The state service MUST own the page lifecycle signals: data state, loading, error, and the
  write/submit outcome; the data service MUST NOT expose raw signals to sections. — MUST
- CRUD use cases flow state → data: every action the UI can take (create/update/delete) and every
  load (read-all/read-one) is a state method that calls the matching data method; the data service
  implements the operation against the api-sdk. The state NEVER implements an operation itself. — MUST
- Sections and the integrator MUST read state signals; they MUST NOT call the data service or
  the api-sdk (dumb sections; api-sdk-state-pattern). — MUST
- The `isMock` switch (showcase/static data vs real akuri-back) lives in the DATA service; the
  state service behaves the same whether the data is mock or real. — MUST
- Any new backend operation MUST first appear in the OpenAPI contract and be regenerated into
  the api-sdk before a page can use it (api-sdk-freshness). — MUST

Exceptions are a methodology decision, not a per-page freedom. — MUST

## Deterministic gate
- `deterministic/check-api-sdk-state-pattern.py <rule.md> [--root <repo> --instance <dir> --app-root <rel> --page <kebab>]`
  — exit 0 PASS / 1 FAIL. The engineering audit inspects ONE page: the state service must NOT
  import the api-sdk, the data service MUST import it, and the page's sections/integrator MUST
  NOT. Proximity: the probabilistic/ and deterministic/ companions are co-located.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
