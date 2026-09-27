---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: README
summary: Secure the product with **authentication** (Firebase Auth) and a single **household identity**:
---

# Feature — Identity & Authentication (health of the household)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Secure the product with **authentication** (Firebase Auth) and a single **household identity**:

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

WRITE INFO: > Folder: 05-features/identity-auth/ · Level: L2 · Product owner: `AkuriMarket`
> (manifest 2026-09-07)
> The WHAT — conceptual, zero technology. The construction guide (persistence → backend →
> frontend trace) lives in `vertical.md`; the build/audit machinery is the per-technology
> orchestrator, not a doc.

## purpose

Secure the product with **authentication** (Firebase Auth) and a single **household identity**:
sign in (Google + anonymous fallback), register/sign out, and keep one household profile as the
scope anchor for every AkuriMarket slice (the single-household model of the product). It is the
entry capability the other features rely on.

## capabilities (WHAT the feature is)

- **Authentication** — sign-in (Google / anonymous), sign-up, sign-out, and token lifecycle via
  Firebase Auth.
- **Household profile** — one household identity (display name, household name) joined to the
  Firebase `uid`; the scope anchor for product data.
- **Secure session** — route guards on the frontend (gated pages), backend enforcement of the
  authenticated `uid` on every request.
- **Onboarding** — first-run household setup (name) and session restore.

## boundaries (what covers / what it does NOT; anti-overlap)

- Covers: identity + household profile + auth-guard for AkuriMarket only.
- Does NOT cover: multi-user/multi-household collaboration or role/permission management (declared
  future, out of first iteration); it does NOT replace the pricing/catalogue domain (those are their
  own features).
- Uniquely owns: the `uid` ↔ household binding and the authenticated request scope.

## functionalities (the SAME set used across the folder — never mix)

| # | Functionality | What it delivers (vertical) | Status |
|---|---------------|------------------------------|--------|
| F1 | authentication | Sign-in (Google/anon), sign-up, sign-out, id-token lifecycle via Firebase Auth | declared/planned |
| F2 | household-profile | Household identity joined to `uid`: display name, household name, onboarding | declared/planned |
| F3 | secure-session | Route guards (frontend) + authenticated `uid` enforcement (backend) | declared/planned |

## iteration scope (this build)

Firebase Auth sign-in + household profile + minimal guard, on the `akuri-back` sandbox with an
in-memory/USER repository and Firestore-free identity (auth handled by Firebase, profile stored per
the dataconnect `usr` shape). Full enforcement lands when the integrated backend binds Data Connect.

## references

- Construction guide: `vertical.md`.
- Auth plumbing exemplar: `../03-project-specs/backend/nestjs/how-tos/how-to-configure-bootstrap-firebase/` and
  `../03-project-specs/frontend/angular/03-app-elements/` (page/scaffold how-tos).
- Manifest scope-include: `../00-manifest/00-project-manifest.md` §2.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
