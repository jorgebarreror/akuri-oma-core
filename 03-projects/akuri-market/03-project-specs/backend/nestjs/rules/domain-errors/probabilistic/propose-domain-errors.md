---
file: propose-domain-errors.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE_DOMAIN_ERRORS
summary: A module's domain errors extend the shared base hierarchy. Your job: propose how the AI writes
category: probabilistic
scope: the probabilistic specification
---

# Proposer — domain-errors (probabilistic)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A module's domain errors extend the shared base hierarchy. Your job: propose how the AI writes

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

WRITE INFO: A module's domain errors extend the shared base hierarchy. Your job: propose how the AI writes
the error classes so they satisfy the invariant.

## what to guarantee
- `domain/errors/{entity}.errors.ts` defines `{Entity}NotFoundError`, `{Entity}DuplicateError`,
  `{Entity}ValidationError`, `{Entity}ForbiddenError` extending the SHARED bases from
  `@/platform-services/utility/domain/errors`.
- Each has a stable `code` and a distinct `name`.
- Use-cases throw these typed errors (never raw `Error`).
- Messages bilingual; `docs/error-catalog.md` has the `| Error | Code | HTTP | en | es |` table.

## gate
`deterministic/check-domain-errors.py <rule.md>` exit 0.
No module re-declares the base error hierarchy.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
