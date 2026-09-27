---
file: domain-errors.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: DOMAIN_ERRORS
summary: A module's domain errors EXTEND the shared base error hierarchy, never re-declare it. — MUST
category: domain-errors
scope: the domain-errors specification
---

# Rule — domain-errors

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A module's domain errors EXTEND the shared base error hierarchy, never re-declare it. — MUST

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

WRITE INFO: > File: 03-project-specs/backend/nestjs/rules/domain-errors/domain-errors.md
> Level: L4 (per-technology) · Gate: structure-checker (grep) + connection-checker · Kind: rule (invariant)

A module's domain errors EXTEND the shared base error hierarchy, never re-declare it. — MUST

The root hierarchy lives in `@/platform-services/utility/domain/errors` (`DomainError` →
`NotFoundError` 404, `ValidationError` 400, `ConflictError` 409, `ForbiddenError` 403,
`AuthenticationError` 401, `ServiceUnavailableError` 503, `InternalError` 500). A module defines
its entity-specific subclasses in `domain/errors/{entity}.errors.ts` that extend these base
classes and carry a stable `code` + a distinct `name` (e.g. `{Entity}NotFoundError`). — MUST

The use-cases THROW these typed errors (not raw `Error`), so the global exception filter maps
each `code` → the correct HTTP status uniformly across the backend. — MUST

Messages are bilingual (`//en:` / `//es:`) and the module's `docs/error-catalog.md` documents
every error in a `| Error | Code | HTTP | en | es |` table (rule bilingual-swagger). — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
