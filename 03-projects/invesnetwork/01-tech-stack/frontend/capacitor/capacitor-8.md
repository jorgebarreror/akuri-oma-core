---
file: capacitor-8.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: CAPACITOR_8
summary: Fill this form to produce a conforming tech-stack artifact.
category: capacitor
scope: the capacitor specification
---

# Tech-Stack — Capacitor 8 (frontend, mobile)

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

WRITE INFO: > File: 01-tech-stack/frontend/capacitor/capacitor-8.md
> Produced by: how-to-write-a-tech-stack.template.md
> Level: L3

Fill this form to produce a conforming tech-stack artifact.

## Fields

1. **technology** — the implementation actually used
   - `frontend.capacitor.*` — Capacitor, the native iOS/Android wrapper around the Angular surfaces. Instances: `invesnetwork-mobile` (+ `-public-mobile`, `-legal-mobile`).

2. **major-version** — real version read from the repo
   - 8 — `@capacitor/core ^8.4.1`, `@capacitor/cli ^8.4.1` in `invesnetwork-platform/package.json` (shared Capacitor version).

3. **layer** — persistence | backend | frontend
   - frontend.

4. **scope-role** — what this technology is FOR
   - Makes the Angular web apps run natively on Android + iOS (the client's mobile expectation). Wraps the web surface; all logic stays in Angular.

5. **capabilities** — what features may rely on it providing
   - Native container for Android + iOS, secure local storage bridge, camera/geolocation access, device APIs, same codebase as web.

6. **depends-on** — dependency registry
   - `frontend.angular.<app>` (the wrapped surface); `persistence.capacitor-storage` (local storage) where used.

7. **canonical-files** — the technology-native file inventory (whitelist)
   - `capacitor.config.*`, `android/`, `ios/`, `@capacitor/*` entries in `package.json`, `GoogleService-Info.plist`, `google-services.json`.

8. **compliance** — the rule bricks that govern this tech, grouped per layer
   - frontend/mobile: capacitor-instances (invesnetwork-mobile / public-mobile / legal-mobile), native-wrapper, platform-specific storage.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
