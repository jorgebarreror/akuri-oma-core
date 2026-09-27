---
file: typed-endpoint-contracts.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: TYPED_ENDPOINT_CONTRACTS
summary: Every HTTP endpoint explicitly declares its input model and its output model with clear,
category: typed-endpoint-contracts
scope: the typed-endpoint-contracts specification
---

# Rule — typed-endpoint-contracts

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Every HTTP endpoint explicitly declares its input model and its output model with clear,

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

WRITE INFO: > File: 03-project-specs/backend/nestjs/rules/typed-endpoint-contracts/typed-endpoint-contracts.md
> Level: L4 (per-technology) · Gate: structure-checker (grep) · Kind: rule (invariant)

Every HTTP endpoint explicitly declares its input model and its output model with clear,
explicit interfaces (DTO classes annotated with Swagger decorators). The typed contract is the
RULE, not the exception; an untyped endpoint is a defect to justify, never a default.

- Every controller handler MUST declare its input via a dedicated DTO class
  (`@ApiProperty`-annotated, class-validator decorated), never a raw/untyped body
  (`@Body()` without a type, `any`, or inline object literals). — MUST
- Every controller handler MUST declare its output via a dedicated response DTO/interface
  (return type explicit, `@ApiResponse({ type: ... })` matching it), never `any`, `Promise<any>`,
  or an undocumented ad-hoc shape. — MUST
- Query and param inputs MUST be bound to declared DTOs as well (`@Query()` / `@Param()` with
  typed classes) when they carry more than a trivial scalar. — MUST
- An endpoint WITHOUT an explicit typed input or output model is allowed ONLY with a written
  justification (override or code comment naming the reason: e.g. file streams, health probes,
  third-party proxying); the absence of typing must be visible and justified, never silent. — MUST
- DTOs live in the module's `infrastructure/http/dtos/` layer (request/response separated) and
  are the single shape published to the OpenAPI contract — the api-sdk consumes exactly these
  models. — MUST

Gate: `deterministic/check-typed-endpoint-contracts.py <rule.md>` — exit 0 PASS / 1 FAIL.
(L1 rule 9: probabilistic proposes; this guarantees.)

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
