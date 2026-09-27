---
file: api-sdk-only-contact.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: API_SDK_ONLY_CONTACT
summary: The akuri-front surfaces talk to the akuri-back sandbox EXCLUSIVELY through the generated api-sdk
category: api-sdk-only-contact
scope: the api-sdk-only-contact specification
---

# Rule — api-sdk-only-contact (the ONLY backend contact)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: The akuri-front surfaces talk to the akuri-back sandbox EXCLUSIVELY through the generated api-sdk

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

WRITE INFO: > File: 03-project-specs/frontend/angular/04-state-and-api-sdk/rules/api-sdk-only-contact/api-sdk-only-contact.md
> Level: L4 (per-technology) · Gate: connection-checker (wiring audit) · Kind: rule (boundary)

The akuri-front surfaces talk to the akuri-back sandbox EXCLUSIVELY through the generated api-sdk
(`src/shared/api-sdk`), never around it. This keeps the frontend bound to the OpenAPI contract
and zero hand-written REST.

- Pages, components, showcase AND core singletons MUST import the api-sdk to reach akuri-back;
  they MUST NOT instantiate raw `HttpClient` for backend calls, NOR hardcode backend URLs. — MUST
- NO mock/sample data in functional pages:`src/modules/` pages show what the api-sdk returns
  (real akuri-back data); mock data is ONLY allowed inside `shared/design/showcase/`. — MUST
- The api-sdk is the ONLY module that may know the backend base URL (via `orval.config.ts` and
  the generated client);it never leaks URLs to pages. — MUST
- The generated client (`shared/api-sdk/generated/`) MUST NOT be hand-edited; regenerate it
  when the contract changes (canonical-files whitelist. — MUST
- Any new backend operation MUST first appear in the OpenAPI contract and be regenerated into the
  api-sdk before a page can use it. — MUST

Exceptions are a methodology decision, not a per-page freedom. — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
