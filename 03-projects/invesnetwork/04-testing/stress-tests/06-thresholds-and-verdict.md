---
file: 06-thresholds-and-verdict.md
doc-type: HOW_TO
level: L2
area: A2
position: 6
title: STRESS_TEST_THRESHOLDS_AND_VERDICT
summary: Declares the deterministic thresholds per scenario, how to read the knee
  (latency before errors), the report format and the PASS/FAIL verdict rules, plus
  the reference baseline measured on dev (single instance) with the raised ceiling.
---

# STRESS_TEST_THRESHOLDS_AND_VERDICT


## CHAPTER 1: PURPOSE & USE MODES


### SECTION 01-PURPOSE

WRITE INFO: purpose = "To declare thresholds and verdict rules so that a stress-test result is
a deterministic PASS/FAIL, not a subjective reading."


### SECTION 02-USE-MODES

WRITE INFO: - USE_MODE=INFORM: know the thresholds and the baseline.
- USE_MODE=CONSTRUCT: tune thresholds in the corresponding scenario.
- USE_MODE=AUDIT: compare the evidence against these thresholds.
- USE_MODE=FIX: re-run the scenario if the verdict is FAIL.

## CHAPTER 2: CONTEXT — TECH & PATTERNS


### SECTION 01-TECHNOLOGIES

WRITE INFO: - TECH=K6 (native thresholds `http_req_duration`, `http_req_failed`).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: - ARCH_PATTERN=THRESHOLD_GATE.
- ARCH_PATTERN=PER_ENDPOINT_TAGS (`http_req_duration{endpoint:...}`).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: - DESIGN_PATTERN=KNEE_BY_LATENCY (saturation appears as rising p95; errors appear later).
- DESIGN_PATTERN=EXPECTED_STATUS (intentional 400 does not count as a failure).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: - VISUAL_PATTERN=THRESHOLD_TABLE.
- VISUAL_PATTERN=NUMBERED_SECTIONS.

## CHAPTER 3: STEPS


### SECTION 01-THRESHOLDS

READ the threshold table:
WRITE INFO: | scenario | metric | threshold |
|---|---|---|
| smoke / load / spike | `http_req_failed` | `< 1%` (tolerant: `< 20%`) |
| smoke / load / spike | `http_req_duration` p95 | `< 800ms` |
| smoke / load / spike | `http_req_duration` p99 | `< 2000ms` |
| stress | `http_req_duration` p95 | `< 1500ms` |
| stress | `http_req_failed` | `< 5%` |
| endpoints | `http_req_duration{endpoint:dbStatus}` p95 | `< 1000ms` |
| endpoints | `http_req_duration{endpoint:utilityHealth}` p95 | `< 300ms` |

### SECTION 02-VERDICT-RULE

IF every threshold passes THEN VERDICT=PASS
ELSE VERDICT=FAIL.
IF `http_req_failed` fails ONLY because of a declared non-2xx expected status THEN
WRITE INFO: CONFIRM `http.expectedStatuses` is applied; otherwise the verdict is a false FAIL.

### SECTION 03-KNEE-READING

WRITE INFO: `knee = the VU stage where p95 grows faster than throughput`.
CONFIRM errors (5xx) are absent while latency grows → the knee is a latency knee.
IF 5xx appear THEN record the break point and the failing endpoint.

### SECTION 04-BASELINE

READ the reference baseline (dev, single instance, ceiling raised; A3 run 2026-09-22):
WRITE INFO: | test | result |
|---|---|
| smoke | 96/96 checks, p95 3.8 ms |
| load (20 VUs) | 1,925 req, 0 failed, p95 5.7 ms, ~16 req/s |
| stress (400 VUs) | 153,393 req, 0 failed, 319 req/s, p95 1.13 s, max 2.99 s |
| endpoints @50 rps | 7,505 req, 0 failed; `dbStatus` p95 17.7 ms vs `utilityHealth` p95 10.2 ms |

CONFIRM the measured run is within the same order of magnitude; a large regression is a finding.

### SECTION 05-REPORT-FORMAT

WRITE INFO: report rows, one per scenario:
  `scenario | requests | rps | p95 | p99 | max | failed_rate | checks | vus_max | verdict`


## CHAPTER 4: EVALUATION & CLOSING


### SECTION 01-EVALUATION

INVOKE `python3 deterministic/check.py --path .`
IF result != PASS THEN VERDICT=FAIL ELSE VERDICT=PASS.

### SECTION 02-REPORT

WRITE INFO: report with format:
WRITE INFO: TE document = 06-thresholds-and-verdict.md
WRITE INFO: TE verdict = <VERDICT>
WRITE INFO: TE result = <PASS | FAIL>
WRITE INFO: TE details = <crossed thresholds, if any>
