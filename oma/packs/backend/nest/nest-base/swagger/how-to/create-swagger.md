---
file: create-swagger.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: CREATE_SWAGGER
summary: >-
  Sets up the Swagger/OpenAPI contract of a NestJS backend and hands it to the
  shared audit orchestrator. Use modes: INFORM, CONSTRUCT, AUDIT.
entry:
  required: [backend-root]
---

# CREATE_SWAGGER

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: constructs the OpenAPI contract of a NestJS backend: the Swagger module
mounted at `/api/docs`, the bearer scheme, and the endpoint/DTO annotations. It is
shared by every `nest` variant; it never decides the module architecture.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=nest; PACKAGE=@nestjs/swagger.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CONTRACT_FIRST; the OpenAPI document is the source for the
audit, not a handwritten copy.

## CHAPTER 3: STEPS

### SECTION 01-MOUNT

WRITE INFO: in `main.ts`, create the document with `SwaggerModule.createDocument`
and mount it with `SwaggerModule.setup('api/docs', app, document)`; add the bearer
scheme when the API uses JWT.

### SECTION 02-ANNOTATE

WRITE INFO: annotate controllers with `@ApiTags` and endpoints with `@ApiOperation`
and `@ApiResponse`; DTOs with `@ApiProperty`. The annotations belong to the
interface-http layer.

### SECTION 03-AUDIT

WRITE INFO: run the shared audit orchestrator [`../swagger.md`](../swagger.md). It
checks that the document is served, valid, matches the routes and carries the
expected annotations. It is the deterministic checkpoint of this how-to.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the how-to is satisfied when the audit orchestrator exits 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
