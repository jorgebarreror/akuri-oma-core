---
file: propose-bff-only-egress.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE_BFF_ONLY_EGRESS
summary: Propose a rule: the sandbox frontend NEVER communicates directly with any entity other than its
category: probabilistic
scope: the probabilistic specification
---

# Proposer — bff-only-egress

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Propose a rule: the sandbox frontend NEVER communicates directly with any entity other than its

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

WRITE INFO: Propose a rule: the sandbox frontend NEVER communicates directly with any entity other than its
assigned BFF backend (akuri-back):
- The ONLY network destination for functional data is the BFF, reached through the generated api-sdk.
- No third-party REST/GraphQL APIs, external databases, or foreign hosts from browser code
  (no `fetch()`, no `XMLHttpRequest`, no `HttpClient` to foreign hosts).
- Single declared exception: Firebase Authentication client SDK, sign-in only, to obtain the ID
  token sent to the BFF. No Firestore/Storage/other Firebase services from the frontend.
- New external integrations are backend adapters in akuri-back exposed via the OpenAPI contract.

The rule MUST contain a `> File:` header, a MUST statement, its canonical keyword
(bff-only-egress / api-sdk / Firebase), its gate (connection-checker, audit), and NO placeholders.
Gate: `deterministic/check-bff-only-egress.py <rule.md>` exit 0 PASS / 1 FAIL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
