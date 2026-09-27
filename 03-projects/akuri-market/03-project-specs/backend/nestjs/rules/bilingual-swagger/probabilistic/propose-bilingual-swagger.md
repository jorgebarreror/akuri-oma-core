# Proposer — bilingual-swagger (probabilistic)

Every user-visible annotation in the HTTP layer is BILINGUAL (en + es). Your job: propose how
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