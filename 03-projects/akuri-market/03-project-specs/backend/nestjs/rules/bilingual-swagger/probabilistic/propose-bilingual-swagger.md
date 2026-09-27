---
file: propose-bilingual-swagger.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE_BILINGUAL_SWAGGER
summary: Every user-visible annotation in the HTTP layer is BILINGUAL (en + es). Your job: propose how
category: probabilistic
scope: the probabilistic specification
---

# Proposer — bilingual-swagger (probabilistic)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Every user-visible annotation in the HTTP layer is BILINGUAL (en + es). Your job: propose how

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

WRITE INFO: Every user-visible annotation in the HTTP layer is BILINGUAL (en + es). Your job: propose how
the AI writes the swagger + error messages so they satisfy the invariant.

## what to guarantee
- Every `@ApiOperation({ summary: 'en: ... | es: ...' })`.
- Every `@ApiResponse({ description: 'en: ... | es: ...' } or '[CODE]' })`.
- Every `@ApiProperty({ description: 'en: ... | es: ...' })` on DTO fields.
- The HTTP error-code references match the module's domain-error classes (`[ENTITY_NOT_FOUND]`).
- Domain error messages carry `//en:` and `//es:` ; `docs/error-catalog.md` has the
  `| Error | Code | HTTP | en | es |` table.

## gate
`deterministic/check-bilingual-swagger.py <rule.md> [--controller <abs>]` exit 0.
No monolingual annotation anywhere in the HTTP layer.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
