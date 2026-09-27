# Rule — typed-endpoint-contracts

> File: 03-project-specs/backend/nestjs/rules/typed-endpoint-contracts/typed-endpoint-contracts.md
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
