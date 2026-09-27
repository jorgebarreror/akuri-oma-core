# Proposer — typed-endpoint-contracts

Propose a rule: every HTTP endpoint explicitly declares its input and output models with clear,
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
