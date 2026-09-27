---
file: api-sdk-freshness.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: API_SDK_FRESHNESS
summary: The generated api-sdk MUST always be in sync with the BFF's OpenAPI contract. A stale api-sdk
category: api-sdk-freshness
scope: the api-sdk-freshness specification
---

# Rule — api-sdk-freshness (the api-sdk MUST be up to date)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: The generated api-sdk MUST always be in sync with the BFF's OpenAPI contract. A stale api-sdk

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

WRITE INFO: > File: 03-project-specs/frontend/angular/04-state-and-api-sdk/rules/api-sdk-freshness/api-sdk-freshness.md
> Level: L4 (per-technology) · Gate: contract-hash check · Kind: rule (contract sync)

The generated api-sdk MUST always be in sync with the BFF's OpenAPI contract. A stale api-sdk
is a build-blocking defect, not a warning.

- The BFF (akuri-back) MUST publish its OpenAPI contract (Swagger at `/explorer-json`). — MUST
- The frontend generation pipeline (`sdk:generate`) MUST: wait for the backend, download the
  contract baseline, regenerate the api-sdk with orval, and compute a contract hash. — MUST
- A deterministic checker MUST compare the contract hash committed in the frontend against a
  freshly fetched contract hash from the running BFF; a mismatch MUST fail the build/audit
  (frontend pages consuming a stale contract are INVALID). — MUST
- After ANY backend endpoint change (route, DTO, status code, tag), the developer MUST run
  `sdk:generate` and commit the regenerated api-sdk + new contract hash before the frontend
  work is considered done. — MUST
- The generated api-sdk and the contract hash MUST NOT be hand-edited. — MUST

Gate: `deterministic/check-api-sdk-freshness.py <rule.md>` — exit 0 PASS / 1 FAIL.
(L1 rule 9: probabilistic proposes; this guarantees.)

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
