# Rule — zero-entities

> File: 03-project-specs/backend/nestjs/rules/zero-entities/zero-entities.md
> Level: L4 (per-technology) · Gate: structure-checker (controller) · Kind: rule (invariant)

At the HTTP boundary, controllers trade ONLY **DTOs**. Domain entities never cross the controller
boundary (no entity in a request/response DTO). Use-cases map entity ↔ DTO. — MUST