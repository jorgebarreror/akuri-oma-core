# Rule — domain-errors

> File: 03-project-specs/backend/nestjs/rules/domain-errors/domain-errors.md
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