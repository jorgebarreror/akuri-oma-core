---
file: 05-environment-throttler.md
doc-type: HOW_TO
level: L2
area: A2
position: 5
title: STRESS_TEST_ENVIRONMENT_AND_THROTTLER
summary: Declares the environment prerequisites (backend, DB, dataconnect emulator,
  Docker) and the throttler-override contract (THROTTLE_LIMIT / THROTTLE_TTL_MS) that
  makes a stress run measure real capacity instead of the 500 req/min/IP ceiling.
  Also records the safe multi-instance note (SynchronizedCron) and the launch recipe.
---

# STRESS_TEST_ENVIRONMENT_AND_THROTTLER


## CHAPTER 1: PURPOSE & USE MODES


### SECTION 01-PURPOSE

WRITE INFO: purpose = "To declare the minimum environment and the contract to raise the global
throttler ceiling, without which any stress test measures the limit and not the capacity."


### SECTION 02-USE-MODES

WRITE INFO: - USE_MODE=INFORM: know the prerequisites and the override.
- USE_MODE=CONSTRUCT: launch the test instance with the high ceiling.
- USE_MODE=AUDIT: verify that `app.module.ts` exposes `THROTTLE_LIMIT`/`THROTTLE_TTL_MS`.
- USE_MODE=FIX: restore the default if the override became hardcoded.

## CHAPTER 2: CONTEXT — TECH & PATTERNS


### SECTION 01-TECHNOLOGIES

WRITE INFO: - TECH=NESTJS (`@nestjs/throttler`, `ThrottlerGuard` global via `APP_GUARD`).
- TECH=POSTGRES (Cloud SQL Auth Proxy on `localhost:5434`) or PGlite.
- TECH=FIREBASE_DATA_CONNECT (emulator on `localhost:10400`).
- TECH=DOCKER (`--network host` on Linux).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: - ARCH_PATTERN=ENV_OVERRIDE (per-environment config, default untouched).
- ARCH_PATTERN=ISOLATED_TEST_INSTANCE (separate port; never the dev instance).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: - DESIGN_PATTERN=DEFAULT_SAFE (without env vars, behavior does not change).
- DESIGN_PATTERN=SINGLE_IP_KEYING (the limit is per IP; one source IP).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: - VISUAL_PATTERN=ENV_TABLE.
- VISUAL_PATTERN=NUMBERED_SECTIONS.

## CHAPTER 3: STEPS


### SECTION 01-CONFIRM-PREREQUISITES

WRITE INFO: CONFIRM `GET {BASE_URL}/api/utility/health` == 200.
CONFIRM `GET {BASE_URL}/api/utility/db-status` == 200 with `status: ok`.
CONFIRM `docker pull grafana/k6` succeeds.
IF DB is down THEN `GET /utility/db-status` returns `maintenance` → fix DB first.

### SECTION 02-READ-THROTTLER-CONTRACT

READ `invesnetwork-backend/src/app.module.ts`:
WRITE INFO: | env var | default | meaning |
|---|---|---|
| `THROTTLE_LIMIT` | `100` prod / `500` dev | requests per window per IP |
| `THROTTLE_TTL_MS` | `60000` | window size (ms) |

### SECTION 03-LAUNCH-TEST-INSTANCE

WRITE INFO: EXECUTE (dedicated port, high ceiling):
  `PORT=3157 THROTTLE_LIMIT=1000000 NODE_ENV=local node --enable-source-maps dist/src/main`
CONFIRM 600 sequential requests to `/api/utility/health` return 0×429.
CONFIRM the dev instance on the default port is untouched.

### SECTION 04-MULTI-INSTANCE-SAFETY

WRITE INFO: RECORD that a second instance is safe for testing because every scheduled job uses
`@SynchronizedCron` (distributed lock): only one instance runs each tick.
CONFIRM before duplicating an instance that no new `@Cron` (unsynchronized) was added.

### SECTION 05-FALLBACK

IF the ceiling cannot be raised THEN run with `--throttle-tolerant` and mark the report
WRITE INFO: PIPELINE-ONLY. CONFIRM the report does NOT claim a capacity number.

## CHAPTER 4: EVALUATION & CLOSING


### SECTION 01-EVALUATION

INVOKE `python3 deterministic/check.py --path .`
IF result != PASS THEN VERDICT=FAIL ELSE VERDICT=PASS.

### SECTION 02-REPORT

WRITE INFO: report with format:
WRITE INFO: TE document = 05-environment-throttler.md
WRITE INFO: TE verdict = <VERDICT>
WRITE INFO: TE result = <PASS | FAIL>
WRITE INFO: TE details = <port used; 429 count at burst; DB status>
