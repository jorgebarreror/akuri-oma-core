# How-To — Configure Swagger header in the bootstrap (main.ts)

> File: 03-project-specs/backend/nestjs/how-tos/how-to-configure-bootstrap-swagger/how-to-configure-bootstrap-swagger.md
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