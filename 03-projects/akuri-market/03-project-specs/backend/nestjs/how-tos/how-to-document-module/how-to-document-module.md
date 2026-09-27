# How-To — Document a Module

> File: 03-project-specs/backend/nestjs/how-tos/how-to-document-module/how-to-document-module.md
> Constructs/updates: `docs/README.md` + `docs/en.md` + `docs/es.md` + `docs/error-catalog.md`, bilingual `//en://es:` JSDoc, and the swagger for the module's endpoints.

## preconditions (ALL must hold — else this does NOT run)
- The module is complete in its phases (architecture, engineering, functionality done + gated). — MUST
- The module's error codes are listed in `docs/error-catalog.md`. — MUST

## steps
1. English as the writing language; bilingual comments `//en:` + `//es:` in code.
2. `docs/README.md` = the module's purpose + how it is wired; `en.md`/`es.md` = the detailed bilingual reference; `error-catalog.md` = every domain error code.
3. Swagger: `@ApiTags`/`@ApiOperation`/`@ApiResponse` on the module's endpoints.

## gate — architecture → engineering → functionality (the module is documented only after those pass)
Documentation is the final phase; it does not precede the module's build gates.