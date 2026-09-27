---
file: orchestrate-bootstrap-nestjs.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: ORCHESTRATE_BOOTSTRAP_NESTJS
summary: Assemble the full `src/main.ts` configuration SO it matches the real `akuri-market-backend` bootstrap:
category: orchestrate-bootstrap-nestjs
scope: the orchestrate-bootstrap-nestjs specification
---

# Orchestrator — Bootstrap a NestJS instance (full main.ts configuration)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Assemble the full `src/main.ts` configuration SO it matches the real `akuri-market-backend` bootstrap:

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

WRITE INFO: > File: 03-project-specs/backend/nestjs/orchestrators/orchestrate-bootstrap-nestjs/orchestrate-bootstrap-nestjs.md
> Kind: orchestrator · Target: configure the COMPLETE `src/main.ts` bootstrap of an existing NestJS
> instance (Firebase init, CORS allow-list, version metadata, .env/ConfigModule, Swagger header) by
> composing the bootstrap-config how-tos in canonical order.
> Area: A2 declares · builds into A3 · Level: L4 (per-technology).
> Relation: EXTENDS `orchestrate-create-nestjs-instance` (which produces the skeleton+boot). This
> orchestrator turns that minimal bootstrap into the full production-shaped main.ts of
> `akuri-market-backend`. It is the PRECONDITION for any module that depends on Firebase/version/env.

## purpose
Assemble the full `src/main.ts` configuration SO it matches the real `akuri-market-backend` bootstrap:
a single NestJS instance that (1) loads `.env` via `dotenv/config`, (2) initializes `firebase-admin`
from env (real or Auth emulator), (3) registers `ConfigModule.forRoot({isGlobal:true})`,
(4) enables the CORS allow-list with `credentials`, (5) surfaces VERSION/GIT_VERSION in the Swagger
header, and (6) sets up Swagger with bearer + bilingual description + ordered @ApiTags.
It is a SEQUENTIAL LIST OF STEPS; each step invokes ONE bootstrap-config how-to (the constructor).

## Socratic negotiation (conditions of entry are ASKED, not assumed)
- **`--instance`** — one of the real bootable instances (`akuri-back`, `akuri-market-backend`) → resolves to a
  real A3 path with `src/main.ts`. Invalid → ABORT.
- **`--emulator`** (optional) — configure Firebase for the Auth emulator (`FIREBASE_AUTH_EMULATOR_HOST`).
- **`--title`** (optional) — the API title for Swagger (default per instance).
- Sufficiency: run `deterministic/check.py <orchestrator.md> --instance <name> [--emulator]`; exit 0 → proceed, else ABORT.

## preconditions (ALL must hold — verified at run time, or this does NOT run)
1. Instance verified (`--instance` → real A3 path with `src/main.ts` and `package.json`). — MUST
2. The instance already boots (from `orchestrate-create-nestjs-instance`) — this orchestrator CONFIGURES it. — MUST
3. Deps present: `firebase-admin`, `@nestjs/config`, `dotenv`, `@nestjs/swagger`. — MUST
4. `.env` (or exported env) declares the Firebase + PORT + FRONTEND_APP_URL keys. — MUST
5. Not already fully configured (idempotence — markers/`initializeApp`/`ConfigModule` come from the how-tos). — MUST

## ordered invocation (each step gated; a precondition/step fail stops the pipeline)
| # | Step | How-To (constructor) | Gate that must pass | Bundled rules/concerns |
|---|------|----------------------|--------------------|----------------------|
| 1 | Load `.env` + ConfigModule | `how-tos/how-to-configure-bootstrap-env` → `build.py --instance` | env form + ConfigService resolves | canonical-files, env |
| 2 | Init Firebase Admin | `how-tos/how-to-configure-bootstrap-firebase` → `build.py --instance [--emulator]` | firebase form + boots (admin.apps.length===1) or fail-fast | P03-SECURITY, canonical-files |
| 3 | Configure CORS allow-list | `how-tos/how-to-configure-bootstrap-cors` → `build.py --instance` | cors form + preflight behavior | canonical-files |
| 4 | Version metadata | `how-tos/how-to-configure-bootstrap-version` → `build.py --instance --title` | version form + header in /api-json | versioning |
| 5 | Swagger header + tags | `how-tos/how-to-configure-bootstrap-swagger` → `build.py --instance --tags` | swagger form + doc JSON | bilingual-swagger, bearer |
| 6 | Build + boot verify (full) | `nest build` + boot probe | build RC=0 + `/api`, `/api-json`, health | behavior (boot gate) |
| 7 | Record in instance-pool | mark bootstrap configured in `02-instance-pool/<instance>.md` | instance recorded | instance-pool |

Order of the global gates across every step is fixed: **architecture → engineering → functionality**;
for bootstrap, a build+clean boot+working Swagger AND Firebase init IS the functionality gate.

## builder rule
Never patch a non-conforming bootstrap piecemeal. A failing step → re-run the step's how-to builder
(it is idempotent) and re-run its gate. If the instance already boots with an older bootstrap, run
this orchestrator to UPGRADE it; do not hand-edit main.ts.

## how-tos it invokes (each a constructor)
`how-to-configure-bootstrap-env`, `how-to-configure-bootstrap-firebase`,
`how-to-configure-bootstrap-cors`, `how-to-configure-bootstrap-version`,
`how-to-configure-bootstrap-swagger`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
