---
file: how-to-configure-bootstrap-version.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_CONFIGURE_BOOTSTRAP_VERSION
summary: Expose the running version, git hash, environment, and date in the Swagger header and the app so the
---

# How-To — Configure versioning in the bootstrap (main.ts)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Expose the running version, git hash, environment, and date in the Swagger header and the app so the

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

WRITE INFO: > File: 03-project-specs/backend/nestjs/how-tos/how-to-configure-bootstrap-version/how-to-configure-bootstrap-version.md
> Constructs: version metadata (VERSION + GIT_VERSION) surfaced at bootstrap and in the Swagger header.
> This is a CONSTRUCTOR (probabilistic description + deterministic/build.py).

## purpose
Expose the running version, git hash, environment, and date in the Swagger header and the app so the
API contract is self-describing. Mirrors `akuri-market-backend` (`@/core/version/version` +
`@/core/version/git-version`).

## architecture (what to build)
Provide a version module in the instance (e.g. `src/core/version/{version.ts, git-version.ts}`) and
use it at bootstrap:
```
import { VERSION } from '@/core/version/version';
import { GIT_VERSION } from '@/core/version/git-version';
const port = (configService.get<number>('PORT') || 3155).toString();
...
const title = '...API';
DocumentBuilder().setVersion(`VERSION: ${GIT_VERSION.version}`)
  .setDescription(`CLIENT: ... \n VERSION: ${GIT_VERSION.version} \n GIT-HASH: ${GIT_VERSION.hash} \n DATE: ${VERSION.date} \n PORT: ${port} \n ENVIRONMENT: ${NODE_ENV}`);
```

## engineering (how it connects)
- `git-version` is generated/read from the repo (`git describe` / build-time); `VERSION` is the semantic value.
- The port comes from `ConfigService` (`PORT`, default per instance) — NOT hardcoded.

## preconditions (ALL must hold — else this does NOT run)
- A version source exists or is created (`src/core/version/`). — MUST
- `bootstrap()` exists. — MUST

## steps
1. Run the deterministic builder:
   `python3 deterministic/build.py --instance <name> [--title '<API title>']`
   -> creates `src/core/version/{version,git-version}.ts` + wires VERSION/GIT_VERSION into main.ts.
2. Verify: the Swagger doc description contains CLIENT/VERSION/GIT-HASH/DATE/PORT/ENVIRONMENT.

## gate
Deterministic `deterministic/check.py` (form). Behavior: boot and fetch `/api-json` info.description
contains the version block.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
