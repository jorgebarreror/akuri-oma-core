---
file: README.md
doc-type: README
level: L2
area: A2
position: 0
title: INVESNETWORK_STRESS_TESTS
summary: Index of the stress-test instruction set for the InvesNetwork backend
  (NestJS). Declares the protocol, the endpoint inventory, authentication, the
  Socket.IO scenario, the throttler/environment contract and the thresholds, and
  points to the real A3 k6 suite. Use to know where to start and what each doc owns.
---

# InvesNetwork — Stress Tests (04-testing)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Instructions to run load/stress tests against the InvesNetwork NestJS backend,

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

WRITE INFO: Instructions to run load/stress tests against the InvesNetwork NestJS backend,
measuring real capacity (not the artificial throttler ceiling).

> A2 **declares**; A3 **builds**. This set declares the protocol and verifies that
> reality (the k6 suite in `invesnetwork-backend/test/load/`) matches the
> declaration. On mismatch, fix A2 — never bend A3.

## Instruction set

| # | Document | What it declares |
|---|----------|------------------|
| 01 | [01-stress-test-protocol.md](./01-stress-test-protocol.md) | The protocol: purpose, use modes, prerequisites, steps, verdict |
| 02 | [02-endpoint-inventory.md](./02-endpoint-inventory.md) | Endpoint catalog (public, authenticated, WebSocket) and expected status |
| 03 | [03-authentication.md](./03-authentication.md) | How to mint and reuse a Firebase token for protected endpoints |
| 04 | [04-websocket-realtime.md](./04-websocket-realtime.md) | Socket.IO scenario: handshake token, gateways and events |
| 05 | [05-environment-throttler.md](./05-environment-throttler.md) | Environment prerequisites and the throttler contract (`THROTTLE_LIMIT`/`THROTTLE_TTL_MS`) |
| 06 | [06-thresholds-and-verdict.md](./06-thresholds-and-verdict.md) | Thresholds, report format, verdict and reference baseline |

## Deterministic tools

- `tools/check-stress-suite.py` — `--action=create|audit|fix`: materializes / verifies the
  A3 k6 suite against this declared set.
- `deterministic/check.py` — set gate: frontmatter + chapter structure + A2↔A3 coherence.

## How to read it

1. To **understand the scope** → this README + `01`.
2. To **run** → `05` (environment) → `01` (steps) → `06` (thresholds).
3. For **specific endpoints** → `02`; with auth → `03`; WebSocket → `04`.
4. To **verify A2=A3** → `deterministic/check.py`.

## Source of truth (A3)

| Artifact | Path |
|----------|------|
| k6 suite | `invesnetwork-backend/test/load/` |
| Throttler contract | `invesnetwork-backend/src/app.module.ts` (`THROTTLE_LIMIT`, `THROTTLE_TTL_MS`) |

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
