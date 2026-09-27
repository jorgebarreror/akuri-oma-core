# Proposer — domain-errors (probabilistic)

A module's domain errors extend the shared base hierarchy. Your job: propose how the AI writes
the error classes so they satisfy the invariant.

## what to guarantee
- `domain/errors/{entity}.errors.ts` defines `{Entity}NotFoundError`, `{Entity}DuplicateError`,
  `{Entity}ValidationError`, `{Entity}ForbiddenError` extending the SHARED bases from
  `@/platform-services/utility/domain/errors`.
- Each has a stable `code` and a distinct `name`.
- Use-cases throw these typed errors (never raw `Error`).
- Messages bilingual; `docs/error-catalog.md` has the `| Error | Code | HTTP | en | es |` table.

## gate
`deterministic/check-domain-errors.py <rule.md>` exit 0.
No module re-declares the base error hierarchy.