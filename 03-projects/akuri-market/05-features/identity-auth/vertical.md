---
file: vertical.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: VERTICAL
summary: Every A3 element traces back to exactly one functionality above:
category: identity-auth
scope: the identity-auth specification
---

# Feature — Identity & Authentication: Vertical Trace (the construction guide)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Every A3 element traces back to exactly one functionality above:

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

WRITE INFO: > Folder: 05-features/identity-auth/ · Level: L2 · Companion of `README.md` (same functionalities).

## top-down (functionality → layer element)

| F | Functionality | Persistence | Backend (module/use-cases) | Endpoints | api-sdk | Frontend (page/section) |
|---|---------------|-------------|----------------------------|-----------|---------|--------------------------|
| F1 | authentication | (Firebase Auth — external; no DB table) | `core-services/iam`: sign-in/sign-out use-cases, verify id-token, `AUTH_TOKEN_VERIFIER` port | `POST /auth/sign-in`, `POST /auth/sign-out` (or verify-only) | pending | pending (`modules/identity*` login) |
| F2 | household-profile | `akuri_identity.hh_user` (joined to `uid`) | `core-services/household`: Household entity + CRUD/lifecycle use-cases, `HH_USER_REPOSITORY` port | `GET /household/profile`, `PATCH /household/profile` | pending | pending (`modules/identity*` profile) |
| F3 | secure-session | (derived from F1/F2) | `core-services/iam`: guard use-case (resolve authenticated `uid` + household), middleware | enforced on every authenticated route | pending | pending (`core/` guard + route guards) |

## bottom-up (layers → functionality)

Every A3 element traces back to exactly one functionality above:
- Backend `src/modules/core-services/iam/` → F1 (auth), F3 (guard).
- Backend `src/modules/core-services/household/` → F2 (profile).
- Frontend `src/app/modules/identity*` → F1/F2 pages; `src/app/core/` → F3 guard.
- Frontend cells F1/F2/F3 are declared-not-built → the cells say "pending", not "absent".

## cross-module invariants

- `hh_user.uid` ↔ Firebase Auth `uid` (the binding anchor; enforced by `AUTH_TOKEN_VERIFIER`).
- Every authenticated request MUST resolve a household scope before any domain data is served
  (F3) — otherwise a domain module leaks unscoped data.
- The sandbox (`akuri-back`) uses an in-memory/firestore-free identity; production binds Firebase
  Auth + Data Connect. No production credential in the sandbox.

## completeness check

- Backend "done" per slice: orchestrator `--verify` passes, `tsc --noEmit` + `nest build` exit 0,
  slice unit/e2e suites pass.
- Frontend "done": api-sdk contact + page rows have real artifacts.
- "pending" cells are the declared partial state, not a gap, while documented as such.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
