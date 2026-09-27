---
file: bilingual-swagger.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: BILINGUAL_SWAGGER
summary: Every user-visible annotation in the HTTP layer is BILINGUAL (English + Spanish), so the API
category: bilingual-swagger
scope: the bilingual-swagger specification
---

# Rule — bilingual-swagger

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Every user-visible annotation in the HTTP layer is BILINGUAL (English + Spanish), so the API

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

WRITE INFO: > File: 03-project-specs/backend/nestjs/rules/bilingual-swagger/bilingual-swagger.md
> Level: L4 (per-technology) · Gate: structure-checker (grep) · Kind: rule (invariant)

Every user-visible annotation in the HTTP layer is BILINGUAL (English + Spanish), so the API
contract is usable by both audiences. — MUST

Concretely, every `@ApiOperation` summary, every `@ApiResponse` description, and every
`@ApiProperty` description carries BOTH `en:` and `es:` text (e.g. `'en: Create {entity} | es:
Crear {entity}'`). The HTTP error-code annotations reference the module's domain-error classes
(`[ENTITY_NOT_FOUND]`). A controller, DTO, or swagger annotation that is monolingual fails. — MUST

The domain error messages themselves are authored bilingual (each error class carries `//en:`
and `//es:` comments), and the module's `docs/error-catalog.md` lists each error in a
`| Error | Code | HTTP | en | es |` table. — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
