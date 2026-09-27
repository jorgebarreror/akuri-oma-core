---
file: propose-api-sdk-freshness.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE_API_SDK_FRESHNESS
summary: Propose a rule: the generated api-sdk MUST always be in sync with the BFF OpenAPI contract:
category: probabilistic
scope: the probabilistic specification
---

# Proposer — api-sdk-freshness

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Propose a rule: the generated api-sdk MUST always be in sync with the BFF OpenAPI contract:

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

WRITE INFO: Propose a rule: the generated api-sdk MUST always be in sync with the BFF OpenAPI contract:
- The BFF publishes its OpenAPI contract (Swagger at `/explorer-json`).
- `sdk:generate` pipeline: wait-for-backend → download contract baseline → orval regenerate →
  compute contract hash.
- A deterministic checker compares the committed contract hash vs a fresh hash from the running
  BFF; mismatch = build/audit FAIL (stale api-sdk is a defect, not a warning).
- After ANY endpoint change, run `sdk:generate` and commit regenerated api-sdk + new hash.
- The generated api-sdk and contract hash are never hand-edited.

The rule MUST contain a `> File:` header, a MUST statement, its canonical keyword
(api-sdk-freshness / contract-hash / orval), its gate (contract-hash check), and NO placeholders.
Gate: `deterministic/check-api-sdk-freshness.py <rule.md>` exit 0 PASS / 1 FAIL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
