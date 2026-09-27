---
file: how-to-create-endpoint.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_CREATE_ENDPOINT
summary: Expose the entity's CRUD + lifecycle endpoints through a THIN controller that delegates to the
---

# How-To — Create an Endpoint (thin controller + swagger bilingual, master-detail)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Expose the entity's CRUD + lifecycle endpoints through a THIN controller that delegates to the

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: see the technology sections of this repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > File: 03-project-specs/backend/nestjs/how-tos/how-to-create-endpoint/how-to-create-endpoint.md
> Constructs: `infrastructure/http/controllers/{entity}.controller.ts` (+ request/response DTOs +
> bilingual swagger). Thin controller, delegates to use-cases (zero-entities), PATCH only (no-put).
> Supports MASTER-DETAIL.
> This is a CONSTRUCTOR (probabilistic description + deterministic/build.py).

## purpose
Expose the entity's CRUD + lifecycle endpoints through a THIN controller that delegates to the
use-case sets, with typed DTOs at the boundary and FULLY BILINGUAL swagger (every `@ApiOperation`
summary, `@ApiResponse` description, and `@ApiProperty` shown in BOTH `en:` and `es:`). The detail
endpoints are nested under the master (`:id/items`...).

## architecture (what to build)
```
infrastructure/http/
├── controllers/{entity}.controller.ts
└── dtos/
    ├── request/{entity}.dto.ts        (CreateDto + UpdateDto; + detail DTOs)
    └── response/{entity}.response.ts  (Response with static from(entity))
```
Controller shape (real pattern, transaction-record.controller.ts):
- `@ApiTags('<Entity>s')`, `@Controller('<entities>')`, `@UseGuards(AuthGuard('firebase'))`, `@ApiBearerAuth()`.
- Injects the CRUD use-cases + lifecycle use-cases as constructor deps; delegates each method to one.
- CRUD: `@Post()`, `@Get()`, `@Get(':id')`, `@Patch(':id')`, `@Delete(':id')` (soft-delete).
- Lifecycle: `@Patch(':id/soft-delete')`, `:id/archive`, `:id/restore`, `:id/suspend`, `@Delete(':id/purge')`.
- MASTER-DETAIL: detail endpoints nested `@Post(':id/items')`, `@Get(':id/items')`,
  `@Get('/items/:itemId')`, `@Patch('/items/:itemId')`, `@Delete('/items/:itemId')`.

## engineering (how it connects, at this level)
- The controller maps DTO <-> use-case input and entity -> Response (`Response.from(entity)`).
  NO business logic here (rule zero-entities): it only wires HTTP to the use-case.
- Swagger BI-LINGÜE — every annotation carries both languages (rule bilingual-swagger):
  `@ApiOperation({ summary: 'en: Create {entity} | es: Crear {entity}' })`
  `@ApiResponse({ status: 404, description: '[ENTITY_NOT_FOUND]' })` (codes reference the error classes)
  `@ApiProperty({ description: 'en: ... | es: ...' })` on DTO fields.
- PATCH only for updates (rule no-put: no @Put).
- MASTER-DETAIL: the detail DTO + response are wired to the detail use-cases; validation of the
  foreign-key (that the master exists) happens in the detail use-case, not the controller.

## preconditions (ALL must hold — else this does NOT run)
- The CRUD + workflow use-case sets exist (how-to-create-use-cases). — MUST
- The domain errors exist (how-to-create-domain-errors) so the swagger references their codes. — MUST
- No controller with that entity already exists. — MUST

## steps
1. Run the deterministic builder:
   `python3 deterministic/build.py --module-dir <abs> --entity <Name> [--detail <Detail>]`
   -> creates the controller + DTOs + response with the bilingual swagger scaffold.
2. Fill the exact `@ApiProperty` examples/descriptions per field with BOTH `en:` and `es:`.
3. Verify the controller only delegates (no business logic) and has no `@Put`.

## gate — architecture → engineering → functionality
- Architecture (structure): controller in `infrastructure/http/controllers/`, uses DTOs not entities
  (zero-entities), request/response DTOs in `dtos/`.
- Engineering (connection): each endpoint wired to the use-case it invokes; no dangling.
- Bilingual rule: every `@ApiOperation`/`@ApiResponse`/`@ApiProperty` is bilingual (checked).
- Functionality: endpoint + swagger verified by the controller/e2e test.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
