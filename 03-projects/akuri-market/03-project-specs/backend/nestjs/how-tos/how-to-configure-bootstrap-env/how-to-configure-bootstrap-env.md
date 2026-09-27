# How-To — Configure environment (.env / ConfigModule) in the bootstrap

> File: 03-project-specs/backend/nestjs/how-tos/how-to-configure-bootstrap-env/how-to-configure-bootstrap-env.md
> Constructs: `.env` loading + global `@nestjs/config` ConfigModule wiring.
> This is a CONSTRUCTOR (probabilistic description + deterministic/build.py).

## purpose
Make environment configuration available everywhere in the app: `.env` is loaded by `dotenv/config`
at the top of `main.ts`, and `ConfigModule.forRoot({ isGlobal: true })` is registered in `app.module.ts`
so any service can `@Inject(ConfigService)` and read env vars (port, Firebase, CORS, frontend URL, ...).

## architecture (what to build)
- `src/main.ts`: FIRST line `import 'dotenv/config';`
- `src/app.module.ts`:
  ```ts
  import { ConfigModule } from '@nestjs/config';
  @Module({ imports: [ConfigModule.forRoot({ isGlobal: true }), ...] })
  ```
- `bootstrap()` reads env through `app.get(ConfigService)` (e.g. `PORT`, `FIREBASE_*`).

## engineering (how it connects)
- `dotenv/config` MUST be the first import so `.env` is loaded before `ConfigService` reads keys.
- `isGlobal: true` makes `ConfigService` injectable app-wide without re-importing per module.
- Credentials stay in `.env` (git-ignored); the API key/private key never appear in source.

## preconditions (ALL must hold — else this does NOT run)
- `.env` file present (or env vars exported) in the instance. — MUST
- `@nestjs/config` + `dotenv` installed. — MUST

## steps
1. Run the deterministic builder:
   `python3 deterministic/build.py --instance <name>`
   -> idempotently inserts `import 'dotenv/config'` + registers `ConfigModule.forRoot({isGlobal:true})`.
2. Verify: a service reading `ConfigService.get('FIREBASE_PROJECT_ID')` resolves the `.env` value.

## gate
Deterministic `deterministic/check.py` (form). Behavior: `ConfigService.get('FIREBASE_PROJECT_ID')`
returns the `.env` value (or an explicitly-injected test value).