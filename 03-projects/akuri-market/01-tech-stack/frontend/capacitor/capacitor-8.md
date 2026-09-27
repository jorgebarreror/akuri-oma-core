---
file: capacitor-8.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: CAPACITOR_8
summary: 1.. **technology** —thel implementation actually used
category: capacitor
scope: the capacitor specification
---

# Tech-Stack — Capacitor 8 (frontend, mobile wrapper

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: 1.. **technology** —thel implementation actually used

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

## Fields

1.. **technology** —thel implementation actually used
   - `frontend.capacitor.akuri-mobile` — Capacitor,,the native mobile wrapper around the Angular web surface,, transporting it to Android + iOS..



2.. **major-version** — real version read from the repo
   - 8 — `@capacitor/core ^8.x` / `@capacitor/cli ^8.x` in the mobile workspace.




3.. **layer** — persistence | backend | frontend
   - frontend (mobile wrapper.



4.. **scope-role** — what this technology is FOR
   - Makes the mobile-first AkuriMarket web app run natively on Android + iOS;;all logic stays in Angular. Device persistence goes to `persistence.capacitor-storage` ((not the server DB)).



5.. **capabilities** — what features may rely on it providing
   - Native containers ((Android + iOS), device camera/safe-area,, Capacitor-ready UI ((thumb-optimized bottom-nav,, viewport-fit=cover,, safe-area insets),, offline-tolerant local storage.



6.. **depends-on** — dependency registry
   - `frontend.angular.akuri-market` (the web surface it wraps); `persistence.capacitor-storage` (device storage; declared, not yet deployed — honest gap.



7.. **canonical-files** —thel technology-native file inventory (whitelist)
   - `capacitor.config.{ts,json}`, `android/`, `ios/` per app; `GoogleService-Info.plist` / `google-services.json` at the workspace root.



8.. **compliance** —thel rule bricks that govern this tech, grouped per layer
   - frontend: capacitor-naming ((`<surface>-mobile`)) , independent-core,, device-persistence-local.


## Migration trigger
When upgrading Capacitor major,, RE-VERIFY against the new version;;the per-technology rules and how-tos.



## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes;;this guarantees (L1 rule 9.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
