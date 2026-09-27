---
file: bff-only-egress.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: BFF_ONLY_EGRESS
summary: The sandbox frontend (akuri-front) MUST NOT communicate directly with any external entity other
category: bff-only-egress
scope: the bff-only-egress specification
---

# Rule — bff-only-egress (the ONLY external entity is the assigned BFF)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: The sandbox frontend (akuri-front) MUST NOT communicate directly with any external entity other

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

WRITE INFO: > File: 03-project-specs/frontend/angular/04-state-and-api-sdk/rules/bff-only-egress/bff-only-egress.md
> Level: L4 (per-technology) · Gate: connection-checker (wiring audit) · Kind: rule (boundary)

The sandbox frontend (akuri-front) MUST NOT communicate directly with any external entity other
than its assigned BFF backend (akuri-back). All business data, third-party integration and business
logic live behind the BFF; the frontend is a pure user-experience surface.

- The ONLY network destination for functional data MUST be the assigned BFF backend
  (akuri-back), reached exclusively through the generated api-sdk. — MUST
- The frontend MUST NOT call third-party REST/GraphQL APIs, external databases, or any
  business backend directly from browser code (no `fetch()`, no `XMLHttpRequest`, no
  `HttpClient` to foreign hosts). — MUST
- The single declared exception is Firebase Authentication (client SDK, sign-in only):
  the frontend may talk to Firebase Auth EXCLUSIVELY to obtain the ID token that is then
  sent to the BFF. No Firestore, no Firebase Storage, no other Firebase service from the
  frontend. — MUST
- Any new external integration MUST be added as a backend adapter (akuri-back) and exposed
  through the OpenAPI contract, never consumed from the frontend. — MUST
- Exceptions are a methodology decision, not a per-page freedom. — MUST

Gate: `deterministic/check-bff-only-egress.py <rule.md>` — exit 0 PASS / 1 FAIL.
(L1 rule 9: probabilistic proposes; this guarantees.)

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
