---
file: 03-authentication.md
doc-type: HOW_TO
level: L2
area: A2
position: 3
title: STRESS_TEST_AUTHENTICATION
summary: Declares how to obtain and reuse a Firebase ID token for stress-testing
  protected endpoints — mint once via POST /auth/register in k6 setup(), reuse
  across VUs, refresh before expiry, and clean up the actor with the dev-only
  e2e-test helper. Also records the per-request Firebase verification cost.
---

# STRESS_TEST_AUTHENTICATION


## CHAPTER 1: PURPOSE & USE MODES


### SECTION 01-PURPOSE

WRITE INFO: purpose = "To declare how the suite obtains a valid token to hit protected
endpoints without registering one user per request: mint ONCE in `setup()` and reuse
it across every VU."


### SECTION 02-USE-MODES

WRITE INFO: - USE_MODE=INFORM: understand the register → token → reuse → cleanup cycle.
- USE_MODE=CONSTRUCT: implement the `auth` scenario in the suite.
- USE_MODE=AUDIT: verify the scenario reuses the token and does not register per request.
- USE_MODE=FIX: move the minting into `setup()` if it is inside `default`.

## CHAPTER 2: CONTEXT — TECH & PATTERNS


### SECTION 01-TECHNOLOGIES

WRITE INFO: - TECH=K6 (`setup()` runs once; `data` is injected into `default`).
- TECH=FIREBASE_AUTH (the backend verifies the ID token with Firebase Admin).
- TECH=NESTJS (guard `AuthGuard('firebase')`; see `src/shared/guards/firebase-auth.guard.ts`).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: - ARCH_PATTERN=BFF_AUTH (backend login returns the Firebase ID token).
- ARCH_PATTERN=SINGLE_ACTOR_REUSE (one actor, one token, N VUs).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: - DESIGN_PATTERN=FIXTURE (the actor and its token are the scenario fixture).
- DESIGN_PATTERN=TEARDOWN (`DELETE /auth/e2e-test/cleanup`).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: - VISUAL_PATTERN=ONE_FLOW_PER_SECTION.
- VISUAL_PATTERN=NUMBERED_SECTIONS.

## CHAPTER 3: STEPS


### SECTION 01-MINT-TOKEN-IN-SETUP

WRITE INFO: EXECUTE in k6 `setup()`:
  `POST {BASE_URL}/auth/register` body `{ email, password, firstName, lastName, termsAccepted: true, privacyAccepted: true }`
  with a UNIQUE email (`stress.<timestamp>.<rand>@e2e-test.com`).
READ response `201`; capture `body.token` (Firebase ID token) and `body.user.id`.
WRITE INFO: RETURN `{ token, userId, email }` as `data`.

### SECTION 02-REUSE-ACROSS-VUS

LOOP over each VU request DO
WRITE INFO:   set header `Authorization: Bearer ${data.token}`
END
WRITE INFO: CONFIRM no `register` call happens inside `default`.
IF a 401 appears THEN the token expired — re-run setup (tokens live ~1h).

### SECTION 03-VERIFY-TOKEN-LIFETIME

WRITE INFO: CONFIRM at start and end of the run that a protected call returns 200.
IF the run exceeds the token TTL THEN split into windows and re-mint between windows.

### SECTION 04-TEARDOWN

WRITE INFO: EXECUTE after the run:
  `DELETE {BASE_URL}/auth/e2e-test/cleanup?email=<actor email>`
IF the endpoint returns 404 THEN it is already cleaned up (idempotent) → CONTINUE.

### SECTION 05-KNOWN-COST

WRITE INFO: RECORD that the Firebase strategy verifies the token AND fetches the UserRecord on
EVERY protected request (`verifyIdToken` + `getUser`, network round-trips to Google).
CONSEQUENCE: latencies on protected rows measure Firebase latency + backend; do NOT
attribute them to the DB alone. Attribute the baseline to `dbStatus` for DB-only cost.

## CHAPTER 4: EVALUATION & CLOSING


### SECTION 01-EVALUATION

INVOKE `python3 deterministic/check.py --path .`
IF result != PASS THEN VERDICT=FAIL ELSE VERDICT=PASS.

### SECTION 02-REPORT

WRITE INFO: report with format:
WRITE INFO: TE document = 03-authentication.md
WRITE INFO: TE verdict = <VERDICT>
WRITE INFO: TE result = <PASS | FAIL>
WRITE INFO: TE details = <token TTL observed; 401 count; cleanup result>
