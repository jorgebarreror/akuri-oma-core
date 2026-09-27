---
file: how-to-configure-bootstrap-swagger.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_CONFIGURE_BOOTSTRAP_SWAGGER
summary: Expose interactive API documentation with a self-describing header: title, bilingual (en+es description),
---

# How-To — Configure Swagger header in the bootstrap (main.ts)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Expose interactive API documentation with a self-describing header: title, bilingual (en+es description),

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

WRITE INFO: > File: 03-project-specs/backend/nestjs/how-tos/how-to-configure-bootstrap-swagger/how-to-configure-bootstrap-swagger.md
> Constructs: the Swagger document set-up in `src/main.ts` (title, bilingual description, bearer auth,
> the version/environment block, and the API tags). This is a CONSTRUCTOR (probabilistic description +
> deterministic/build.py).

## purpose
Expose interactive API documentation with a self-describing header: title, bilingual (en+es description),
bearer auth, the version/environment block (from how-to-configure-bootstrap-version), and the ordered
`@ApiTags` groups. Mirrors `akuri-market-backend` (`SwaggerModule.setup` + `DocumentBuilder`).

## architecture (what to build)
In `src/main.ts`:
```
const options = new DocumentBuilder()
  .setTitle(title)
  .setDescription(`CLIENT: ... \n VERSION: ... \n GIT-HASH: ... \n DATE: ... \n PORT: ... \n ENVIRONMENT: ...`)
  .setVersion(`VERSION: ...`)
  .addBearerAuth()
  .addTag('App', 'Root health')            // ordered tags: App → Bootstrap → IAM/Authentication → modules...
  .build();
const document = SwaggerModule.createDocument(app, options);
SwaggerModule.setup('explorer', app, document, { swaggerOptions: { persistAuthorization: true } });
```

## engineering (how it connects)
- The bearer auth tag matches the `@ApiBearerAuth()` + `AuthGuard('firebase')` used across controllers.
- Tags are added in a fixed order so the doc groups modules predictably.
- `persistAuthorization: true` keeps the entered token across reloads.

## preconditions (ALL must hold — else this does NOT run)
- `@nestjs/swagger` installed. — MUST
- `bootstrap()` + a version source (from how-to-configure-bootstrap-version) exist. — MUST

## steps
1. Run the deterministic builder:
   `python3 deterministic/build.py --instance <name> --tags '<Tag,desc>;...'`
   -> idempotently writes the Swagger block with bearer + bilingual + tags + version block.
2. Verify: `GET /explorer` returns the UI; `GET /explorer-json` (or `/api-json`) carries the header.

## gate
Deterministic `deterministic/check.py` (form). Behavior: fetching the OpenAPI JSON returns the title,
bearer security scheme, the version block, and the declared tags.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
