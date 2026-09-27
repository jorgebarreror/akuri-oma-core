---
file: capacitor-storage.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: CAPACITOR_STORAGE
summary: Fill this form to produce a conforming tech-stack artifact.
category: capacitor-storage
scope: the capacitor-storage specification
---

# Tech-Stack — Capacitor Storage (offline/local storage, persistence)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Fill this form to produce a conforming tech-stack artifact.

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

WRITE INFO: > File: 01-tech-stack/persistence/capacitor-storage/capacitor-storage.md
> Produced by: how-to-write-a-tech-stack.template.md
> Level: L3

Fill this form to produce a conforming tech-stack artifact.

## Fields

1. **technology** — the implementation actually used
   - `persistence.capacitor-storage` — the device/browser local storage of the Angular-in-Capacitor
     surfaces. It is its own persistence technology (a platform-specific storage tech), NOT part of
     the generic Data Connect / Firestore persistence nor a sub-folder of `frontend/capacitor/`. It
     uses the concrete browser/web storage APIs.

2. **major-version** — real version read from the repo
   - **No explicit version** (case 1): web/browser storage (`localStorage` / `sessionStorage`) is a
     platform API without a file-named major; key namespaces and the session-draft mechanism are the
     contract. File named `capacitor-storage.md`.

3. **layer** — persistence | backend | frontend
   - persistence (device-local persistence for the Capacitor-wrapped Angular surfaces).

4. **scope-role** — what this technology is FOR
   - Offline/local persistence on the device for the Capacitor (Android/iOS/web) surfaces: tokens,
     user profile, cookie consent, legal bundle cache, and in-session working drafts — all off-line
     of the server database.

5. **capabilities** — what features may rely on it providing
   - Browser `localStorage` / `sessionStorage`; namespaced keys; in-session draft persistence with
     TTL via `WorkingMemoryService`; token/profile dual-storage (`inv_auth_*`, `inv_user_profile`) on
     both localStorage and sessionStorage.

6. **depends-on** — dependency registry
   - `frontend.capacitor.*` (the wrapped surfaces it persists for); `frontend.angular.shared-lib`
     (the storage services that own the key namespaces).

7. **canonical-files** — the technology-native file inventory (whitelist)
   - No dedicated config file: the contract is the key namespaces in the storage services (e.g.
     `WorkingMemoryService`, `SharedAuthStateService`). Canonical prefixes: localStorage `inv_` /
     `invesnetwork_` (`inv_cookie_consent`, `invesnetwork_legal_bundle`), session drafts `oma_wm_`
     (`oma_wm_<module>_<draftKey>`, payload `{data, ts, v}` + TTL).

8. **compliance** — the rule bricks that govern this tech, grouped per layer
   - persistence/capacitor-storage: canonical-key-prefixes (`inv_` localStorage, module-prefixed
     sessionStorage), dual-token-storage, session-draft-TTL (WorkingMemoryService), no-server-data
     (offline/local only, never the source of truth for relational records).

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
