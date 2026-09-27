---
file: propose-typed-endpoint-contracts.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE_TYPED_ENDPOINT_CONTRACTS
summary: Propose a rule: every HTTP endpoint explicitly declares its input and output models with clear,
category: probabilistic
scope: the probabilistic specification
---

# Proposer — typed-endpoint-contracts

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Propose a rule: every HTTP endpoint explicitly declares its input and output models with clear,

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

WRITE INFO: Propose a rule: every HTTP endpoint explicitly declares its input and output models with clear,
explicit interfaces (DTO classes with Swagger decorators):
- Input: dedicated `@ApiProperty` + class-validator DTO class; never raw body, `any`, or inline
  object literals.
- Output: explicit return type + `@ApiResponse({ type: ... })`; never `any` or undocumented shapes.
- Query/param inputs bound to typed DTOs when non-trivial.
- Untyped endpoint allowed ONLY with a written justification (override or comment naming the
  reason); never silent.
- DTOs live in `infrastructure/http/dtos/` (request/response separated) and are the exact shape
  published to OpenAPI — the api-sdk consumes exactly these models.

The rule MUST contain a `> File:` header, a MUST statement, its canonical keyword
(typed-endpoint-contracts / DTO / @ApiResponse), its gate (structure-checker), and NO placeholders.
Gate: `deterministic/check-typed-endpoint-contracts.py <rule.md>` exit 0 PASS / 1 FAIL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
