# Proposer — how-to-create-endpoint (probabilistic description)

You are the PROBABILISTIC proposer. `deterministic/build.py` GUARANTEES construction.
Describe the endpoints so the builder is unambiguous.

## what is constructed
A THIN controller exposing CRUD + lifecycle endpoints (PATCH only), with request/response DTOs
at the boundary and FULLY BILINGUAL swagger (each `@ApiOperation`/`@ApiResponse`/`@ApiProperty`
shows `en:` and `es:`). MASTER-DETAIL: detail endpoints nested under the master.

## architecture — folders and files
- `infrastructure/http/controllers/{entity}.controller.ts`
- `infrastructure/http/dtos/request/{entity}.dto.ts` (Create + Update; + detail DTOs)
- `infrastructure/http/dtos/response/{entity}.response.ts` (static from(entity))
- Endpoints: `POST /`, `GET /`, `GET /:id`, `PATCH /:id`, `DELETE /:id` (soft),
  `PATCH /:id/{soft-delete,archive,restore,suspend}`, `DELETE /:id/purge`;
  detail: `POST /:id/items`, `GET /:id/items`, `GET /items/:itemId`, `PATCH /items/:itemId`,
  `DELETE /items/:itemId`.

## engineering — how it connects
- Controller maps DTO <-> use-case input and entity -> Response(from). NO business logic (zero-entities).
- Swagger bilingual (bilingual-swagger rule): every annotation carries `en:` + `es:`; 404/409
  descriptions reference the error-class codes.
- PATCH only (no-put rule). Detail foreign-key validation lives in the detail use-case.

## entry conditions (preconditions)
Use-case sets exist; domain errors exist; no existing same-entity controller.

## gate you must satisfy
- `deterministic/build.py --module-dir <abs> --entity <Name> [--detail <Detail>]` exits 0.
- Co-located `deterministic/check.py` (form gate) passes.
- Controller is thin (delegates), PATCH-only, bilingual swagger — verified.