---
file: how-to-create-domain-errors.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_CREATE_DOMAIN_ERRORS
summary: Define the module's domain-error classes that extend the SHARED base error hierarchy
---

# How-To — Create Domain Errors (bilingual i18n, codes)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Define the module's domain-error classes that extend the SHARED base error hierarchy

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

WRITE INFO: > File: 03-project-specs/backend/nestjs/how-tos/how-to-create-domain-errors/how-to-create-domain-errors.md
> Constructs: `domain/errors/{entity}.errors.ts` + `domain/errors/index.ts` + bilingual error-catalog.
> This is a CONSTRUCTOR (probabilistic description + deterministic/build.py).

## purpose
Define the module's domain-error classes that extend the SHARED base error hierarchy
(`@/platform-services/utility/domain/errors`: NotFoundError, ValidationError, ConflictError,
ForbiddenError, AuthenticationError, ServiceUnavailableError, InternalError), each with a stable
`code` and bilingual messages. Also produce/update the module's `docs/error-catalog.md` in
EN/ES so every error is documented for swagger and API consumers.

## i18n rule (every user-facing error carries its own translations — the frontend NEVER translates)
Every error class MUST carry an `i18n: { en: string, es: string, ... }` object with the UI texts
per language, passed to the shared base via `super({ message, i18n })` (real pattern:
`transaction-record.errors.ts` / `commercial.errors.ts`). The frontend displays `i18n[lang]`
directly — the backend owns the texts, so the client is not responsible for translating.
Extensible to any language key (en, es, fr, pt, ...); `en` and `es` are REQUIRED. — MUST

## architecture (what to build)
```
domain/errors/
├── {entity}.errors.ts      ← the error classes for this entity
└── index.ts                ← barrel re-exporting them
docs/error-catalog.md       ← bilingual catalog (en/es): Error | Code | HTTP | i18n en | i18n es
```
Each error class, following the real pattern (transaction-record.errors.ts):
```ts
export class {Entity}NotFoundError extends NotFoundError {
  constructor(id: string) {
    super('{Entity}', id);   // message interno EN (para logs/debug)
    this.i18n = { en: `{Entity} with ID ${id} not found`, es: `{Entity} con ID ${id} no encontrado` };
    this.name = '{Entity}NotFoundError';
  }
}
export class {Entity}DuplicateError extends ConflictError {
  constructor(key: string) {
    super(`{Entity} with '${key}' already exists`);
    this.i18n = { en: `{Entity} '${key}' already exists`, es: `El {Entity} '${key}' ya existe` };
    this.name = '{Entity}DuplicateError';
  }
}
```
- A `NotFoundError` subclass gets HTTP 404 / code `NOT_FOUND`; `ValidationError` 400 `VALIDATION_ERROR`;
  `ConflictError` 409 `CONFLICT`; `ForbiddenError` 403 `FORBIDDEN`.
- Every user-facing text MUST be carried in `i18n` (EN + ES at least), so swagger/API consumers
  show `i18n[lang]` without translating (rule bilingual-swagger). The thrown `message` may stay EN
  internally (logs), but the UI text lives in `i18n`.

## engineering (how it connects, at this level)
- These errors extend the SHARED base classes (cross-module, from `@/platform-services/utility`),
  so the global exception filter maps `code` -> HTTP status uniformly across the whole backend.
  A module NEVER redefines the base hierarchy (rule domain-errors).
- The use-cases throw these errors (e.g. `find-by-id` throws `{Entity}NotFoundError` when absent),
  and the connection-checker verifies the use-case references its own error classes.
- MASTER-DETAIL: the detail entity has its own error classes (`{Detail}NotFoundError`,
  `{Detail}DuplicateError`) alongside the master's, in the same barrel.

## preconditions (ALL must hold — else this does NOT run)
- A module exists; the shared utility error hierarchy is present in the monorepo. — MUST
- No `{entity}.errors.ts` already exists for that entity. — MUST

## steps
1. Run the deterministic builder:
   `python3 deterministic/build.py --module-dir <abs> --entity <Name> [--detail <Detail>]`
   -> creates `domain/errors/{entity}.errors.ts` + barrel `index.ts` (+ detail errors) and
   appends/updates `docs/error-catalog.md` with the bilingual rows.
2. Add any feature-specific errors and their `i18n` (EN + ES at least).
3. Verify every error carries `i18n.en` and `i18n.es`, and the error-catalog is bilingual.

## gate — architecture → engineering → functionality
- Architecture (structure-checker): error classes in `domain/errors/`, extend the shared bases;
  `index.ts` barrel present; each class sets `this.i18n` with `en` and `es`.
- Engineering (connection): errors are thrown by the corresponding use-cases (cross-module deps
  resolved via `@/`); no dangling reference.
- Functionality: the exception filter maps each `code` to the right HTTP status (tested at the
  controller/e2e step) and the payload carries `i18n`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
