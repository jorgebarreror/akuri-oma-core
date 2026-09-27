---
file: how-to-document-module.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_DOCUMENT_MODULE
summary: - The module is complete in its phases (architecture, engineering, functionality done + gated). — MUST
---

# How-To — Document a Module

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: - The module is complete in its phases (architecture, engineering, functionality done + gated). — MUST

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

WRITE INFO: > File: 03-project-specs/backend/nestjs/how-tos/how-to-document-module/how-to-document-module.md
> Constructs/updates: `docs/README.md` + `docs/en.md` + `docs/es.md` + `docs/error-catalog.md`, bilingual `//en://es:` JSDoc, and the swagger for the module's endpoints.

## preconditions (ALL must hold — else this does NOT run)
- The module is complete in its phases (architecture, engineering, functionality done + gated). — MUST
- The module's error codes are listed in `docs/error-catalog.md`. — MUST

## steps
1. English as the writing language; bilingual comments `//en:` + `//es:` in code.
2. `docs/README.md` = the module's purpose + how it is wired; `en.md`/`es.md` = the detailed bilingual reference; `error-catalog.md` = every domain error code.
3. Swagger: `@ApiTags`/`@ApiOperation`/`@ApiResponse` on the module's endpoints.

## gate — architecture → engineering → functionality (the module is documented only after those pass)
Documentation is the final phase; it does not precede the module's build gates.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
