---
file: 02-endpoint-inventory.md
doc-type: HOW_TO
level: L2
area: A2
position: 2
title: STRESS_TEST_ENDPOINT_INVENTORY
summary: Declares the endpoint inventory used by the stress suite (public, DB-backed
  and validation paths, plus authenticated and WebSocket targets), each with method,
  expected status and the resource it exercises. This inventory MUST match
  invesnetwork-backend/test/load/config.js (A3).
---

# STRESS_TEST_ENDPOINT_INVENTORY


## CHAPTER 1: PURPOSE & USE MODES


### SECTION 01-PURPOSE

WRITE INFO: purpose = "To declare, endpoint by endpoint, what is stressed, with which expected
status and which resource it exercises, so the suite (A3) is traceable and auditable."


### SECTION 02-USE-MODES

WRITE INFO: - USE_MODE=INFORM: read the table to choose the test target.
- USE_MODE=CONSTRUCT: when adding a new endpoint to the suite, add it here first.
- USE_MODE=AUDIT: `tools/check-stress-suite.py --action=audit` compares this table with `config.js`.
- USE_MODE=FIX: re-sync `config.js` with this table.

## CHAPTER 2: CONTEXT — TECH & PATTERNS


### SECTION 01-TECHNOLOGIES

WRITE INFO: - TECH=k6 (tagged by `endpoint` for per-route metrics).
- TECH=NESTJS (global prefix `/api`).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: - ARCH_PATTERN=TIERED_ENDPOINTS (liveness → DB-backed → validation).
- ARCH_PATTERN=EXPECTED_STATUS_PER_ROUTE.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: - DESIGN_PATTERN=WEIGHTED_MIX (the mixed profile weights cheap routes vs DB).
- DESIGN_PATTERN=TAGGED_METRICS (`tags.endpoint`).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: - VISUAL_PATTERN=TABLE_IS_THE_CONTRACT.
- VISUAL_PATTERN=NUMBERED_SECTIONS.

## CHAPTER 3: STEPS


### SECTION 01-PUBLIC-ENDPOINTS

READ the table below; every row is `GET` and requires no auth.
WRITE INFO: | key (config.js) | path | expected | tier | resource |
|---|---|---|---|---|
| `root` | `/` | 200 | 1 liveness | CPU (Hello World) |
| `version` | `/version` | 200 | 1 liveness | CPU (git version) |
| `utilityHealth` | `/utility/health` | 200 | 1 liveness | CPU |
| `loginInit` | `/pages/auth/login-init` | 200 | 1 liveness | in-memory page init |
| `registerInit` | `/pages/auth/register-init` | 200 | 1 liveness | in-memory page init |
| `recoveryInit` | `/pages/auth/recovery-init` | 200 | 1 liveness | in-memory page init |
| `dbStatus` | `/utility/db-status` | 200 | 2 DB probe | DataConnect/Postgres round-trip |
| `placesDetailsInvalid` | `/places/details` (no `placeId`) | 400 | 3 validation | error path (no external call) |

### SECTION 02-AUTHENTICATED-ENDPOINTS

READ `03-authentication.md` first. Protected rows are `GET` with `Authorization: Bearer <idToken>`.
WRITE INFO: | key | path | expected | resource |
|---|---|---|---|
| `me` | `/auth/profile` | 200 | actor profile |
| `transversalSummary` | `/utility/transversal-summary` | 200 | aggregate counters (DB) |

### SECTION 03-WEBSOCKET-ENDPOINTS

READ `04-websocket-realtime.md`. Realtime gateways with token in the handshake.
WRITE INFO: | gateway | namespace | auth | test event |
|---|---|---|---|
| CommunicationChatGateway | `/` (default) | `handshake.auth.token` | connect + `socket:error` |
| TaskRealtimeGateway | `/tasks` | `handshake.auth.token` | connect |

### SECTION 04-ADD-A-NEW-TARGET

IF a new endpoint is needed THEN:
WRITE INFO: TE its row here (key, path, expected, tier, resource).
  INVOKE `tools/check-stress-suite.py --action=fix` to mirror it into `config.js`.
WRITE INFO:   CONFIRM the row appears in `config.js` `ENDPOINTS`.
IF found in A3 but not declared here THEN the check FAILS (A2 drifted).

## CHAPTER 4: EVALUATION & CLOSING


### SECTION 01-EVALUATION

INVOKE `python3 deterministic/check.py --path .`
IF result != PASS THEN VERDICT=FAIL ELSE VERDICT=PASS.

### SECTION 02-REPORT

WRITE INFO: report with format:
WRITE INFO: TE document = 02-endpoint-inventory.md
WRITE INFO: TE verdict = <VERDICT>
WRITE INFO: TE result = <PASS | FAIL>
WRITE INFO: TE details = <missing | extra keys vs config.js>
