---
file: 01-stress-test-protocol.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: STRESS_TEST_PROTOCOL
summary: Declares the end-to-end protocol to load/stress-test the InvesNetwork
  NestJS backend with k6 — prerequisites, throttler override, scenarios (smoke,
  load, stress, spike, per-endpoint), the evidence to capture, and the verdict.
  Use modes INFORM, CONSTRUCT, AUDIT, FIX.
---

# STRESS_TEST_PROTOCOL


## CHAPTER 1: PURPOSE & USE MODES


### SECTION 01-PURPOSE

WRITE INFO: purpose = "To declare the deterministic procedure to measure the capacity of the
InvesNetwork backend (NestJS) under load and stress with k6, guaranteeing that what is
measured is the real system capacity and not the artificial ceiling of the global
throttler."


### SECTION 02-USE-MODES

WRITE INFO: - USE_MODE=INFORM: read the SUMMARY and the sections of interest; do not execute.
- USE_MODE=CONSTRUCT: follow CHAPTER 3 in order, invoking the declared commands.
- USE_MODE=AUDIT: apply CHAPTER 4 over the set and over A3.
- USE_MODE=FIX: re-materialize the k6 suite with
  `python3 tools/check-stress-suite.py --action=fix` and re-audit.

## CHAPTER 2: CONTEXT — TECH & PATTERNS


### SECTION 01-TECHNOLOGIES

WRITE INFO: - TECH=k6 (Grafana k6; runs via Docker `grafana/k6`, no host install).
- TECH=DOCKER (`--network host` to reach the host `localhost` on Linux).
- TECH=NESTJS (target backend; global prefix `/api`).
- TECH=SOCKET.IO (realtime WebSocket; see `04-websocket-realtime.md`).
- TECH=PYTHON (deterministic gates in `tools/` and `deterministic/`).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: - ARCH_PATTERN=DECLARE_THEN_VERIFY (A2 declares; `deterministic/check.py` verifies A2↔A3).
- ARCH_PATTERN=SINGLE_TOOL_THREE_FLAVORS (create | audit | fix).
- ARCH_PATTERN=SCENARIO_LADDER (smoke → load → stress → spike → per-endpoint).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: - DESIGN_PATTERN=STRATEGY (each k6 scenario is a load strategy).
- DESIGN_PATTERN=THRESHOLD_GATE (the verdict is PASS/FAIL by threshold, not by human reading).
- DESIGN_PATTERN=EXPECTED_STATUS (each endpoint declares its expected status; an
  intentional 400 does not count as a failure via `http.expectedStatuses`).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: - VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH (frontmatter; the inventory lives in
  `02-endpoint-inventory.md` and in A3 `config.js`).
- VISUAL_PATTERN=NUMBERED_SECTIONS (two digits, from 01).

## CHAPTER 3: STEPS


### SECTION 01-CONFIRM-PREREQUISITES

WRITE INFO: CONFIRM backend reachable (`GET /api/utility/health` == 200).
CONFIRM A3 suite exists (`invesnetwork-backend/test/load/`).
CONFIRM Docker available (`docker ps`).
IF any CONFIRM fails THEN STOP_PIPELINE with REPORT=FAIL.

### SECTION 02-RAISE-THROTTLE-CEILING

READ `invesnetwork-backend/src/app.module.ts`; the throttler reads `THROTTLE_LIMIT`
WRITE INFO: (default 100 prod / 500 dev) and `THROTTLE_TTL_MS` (default 60000).
EXECUTE a dedicated instance with a high ceiling (never touch the dev instance):
  `PORT=3157 THROTTLE_LIMIT=1000000 NODE_ENV=local node --enable-source-maps dist/src/main`
CONFIRM 600 sequential requests return 0×429.
IF the ceiling cannot be raised THEN run with `--throttle-tolerant` and mark the
WRITE INFO: report as PIPELINE-ONLY (NOT a capacity measurement).

### SECTION 03-RUN-SCENARIO-LADDER

WRITE INFO: EXECUTE `./test/load/run.sh smoke   --base <BASE_URL>` (sanity).
EXECUTE `./test/load/run.sh load    --base <BASE_URL>` (normal concurrency).
EXECUTE `./test/load/run.sh stress  --base <BASE_URL>` (breaking point).
EXECUTE `./test/load/run.sh spike   --base <BASE_URL>` (spike + recovery).
EXECUTE `./test/load/run.sh endpoints --base <BASE_URL> --rate <R>` (per endpoint).
WAIT for each run to end; capture its k6 summary.

### SECTION 04-COLLECT-EVIDENCE

WRITE INFO: evidence = {scenario, requests, rps, p95, p99, max, failed_rate, checks, vus_max}.
LOOP over each scenario DO record a row of evidence END.
IF `--throttle-tolerant` THEN annotate the 429 rate as an artifact of the throttler.

### SECTION 05-AUTHENTICATED-SCENARIO (OPTIONAL)

IF protected endpoints are in scope THEN follow `03-authentication.md`:
WRITE INFO:   mint ONE token in `setup()`, reuse it across VUs, and tag the run `auth`.
IF WebSocket is in scope THEN follow `04-websocket-realtime.md`.

### SECTION 06-CLOSE-WITH-VERDICT

WRITE INFO: APPLY `06-thresholds-and-verdict.md` to the collected evidence.
INVOKE tools.check-stress-suite --action=audit --path .
IF result != PASS THEN STOP_PIPELINE with REPORT=FAIL
ELSE VERDICT=PASS.

## CHAPTER 4: EVALUATION & CLOSING


### SECTION 01-EVALUATION

INVOKE `python3 deterministic/check.py --path .`
IF result != PASS THEN VERDICT=FAIL
ELSE
  INVOKE `python3 tools/check-stress-suite.py --action=audit --path .`
  IF result != PASS THEN VERDICT=FAIL
  ELSE VERDICT=PASS
END
WRITE INFO: The protocol is CLOSED only if VERDICT=PASS.

### SECTION 02-REPORT

WRITE INFO: report with format:
WRITE INFO: TE document = 01-stress-test-protocol.md
WRITE INFO: TE use_mode = <USE_MODE>
WRITE INFO: TE verdict = <VERDICT>
WRITE INFO: TE result = <PASS | FAIL>
WRITE INFO: TE details = <for FAIL: the TOOL_ID and its output>
WRITE INFO: TE baseline = <rows from 06 for comparison>

## References

- Endpoints: `02-endpoint-inventory.md` · Auth: `03-authentication.md`
- WebSocket: `04-websocket-realtime.md` · Environment: `05-environment-throttler.md`
- Thresholds: `06-thresholds-and-verdict.md`
