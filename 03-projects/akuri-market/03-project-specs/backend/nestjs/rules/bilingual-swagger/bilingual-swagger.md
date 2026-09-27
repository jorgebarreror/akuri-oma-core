# Rule — bilingual-swagger

> File: 03-project-specs/backend/nestjs/rules/bilingual-swagger/bilingual-swagger.md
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