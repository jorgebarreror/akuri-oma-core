# Proposer — how-to-create-domain-errors (probabilistic description)

You are the PROBABILISTIC proposer. `deterministic/build.py` GUARANTEES construction.
Describe the errors to build so the builder is unambiguous.

## what is constructed
A module's domain-error classes extending the SHARED base hierarchy, each carrying an
`i18n` object (EN + ES at least) with the UI texts, plus a bilingual catalog.

## architecture — folders and files
- `domain/errors/{entity}.errors.ts` — classes `{Entity}NotFoundError`(404), `{Entity}DuplicateError`(409),
  `{Entity}ValidationError`(400), `{Entity}ForbiddenError`(403), each extending the shared base
  (NotFoundError/ConflictError/ValidationError/ForbiddenError from `@/platform-services/utility/domain/errors`),
  and EACH setting `this.i18n = { en: <english UI text>, es: <spanish UI text> }`.
- `domain/errors/index.ts` — barrel re-exporting all of them.
- `docs/error-catalog.md` — bilingual table | Error | Code | HTTP | i18n en | i18n es |.

## i18n rule (MUST)
Every user-facing error sets `this.i18n` with at least `en` and `es` (extensible to any language
key). The frontend shows `i18n[lang]` WITHOUT translating — the backend owns the UI texts.

## engineering — how it connects
- Errors extend the SHARED base, so the global exception filter maps `code` -> HTTP uniformly
  (rule domain-errors: never redefine the base hierarchy per module) and emits `i18n` in the payload.
- Use-cases THROW these errors (e.g. find-by-id throws `{Entity}NotFoundError` when absent).
- MASTER-DETAIL: `--detail` also emits the detail's error classes in the same barrel.

## entry conditions (preconditions)
Module exists; shared utility error hierarchy present; no `{entity}.errors.ts` existing.

## gate you must satisfy
- `deterministic/build.py --module-dir <abs> --entity <Name> [--detail <Detail>]` exits 0.
- Co-located `deterministic/check.py` (form gate) passes.
- Every error sets `i18n.en` and `i18n.es`; error-catalog is bilingual — verified.