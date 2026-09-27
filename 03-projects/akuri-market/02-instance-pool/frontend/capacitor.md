---
file: capacitor.md
doc-type: INSTANCE
level: L4
area: A2
position: 1
title: CAPACITOR
summary: akuri-market-mobile (Android + iOS wrapper around the akuri-market web surface). It makes the
layer: frontend
technology: capacitor
instance: akuri-market-mobile (Android + iOS wrapper around the akuri-market web surface). It makes the
repo-location: akuri-market-monorepo/akuri-market-capacitor/, app under akuri-market-mobile/.
path: akuri-market-mobile/capacitor.config.{ts,json}
entry-point: akuri-market-mobile/capacitor.config.{ts,json}; native platform sources under
status: declared
ruleset: []
---

# Instance Pool — Capacitor (frontend, mobile wrapper)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: 1. **instance** — the Capacitor native wrappers around the Angular web surface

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

WRITE INFO: > File: 02-instance-pool/frontend/capacitor.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4

## Fields

1. **instance** — the Capacitor native wrappers around the Angular web surface
   - `akuri-market-mobile` (Android + iOS wrapper around the `akuri-market` web surface). It makes the
     mobile-first web app run natively on Android + iOS; all logic stays in Angular.

2. **repo-location** — `akuri-market-monorepo/akuri-market-capacitor/`, app under `akuri-market-mobile/`.

3. **entry-point** — `akuri-market-mobile/capacitor.config.{ts,json}`; native platform sources under
   `android/` and `ios/`; `GoogleService-Info.plist` / `google-services.json` at the workspace root.

4. **naming** — app named `<surface>-mobile` = `akuri-market-mobile`; shared Capacitor version carried in
   the workspace `package.json` (`@capacitor/*`); canonical platform files `capacitor.config.*`, `android/`, `ios/`.

5. **version-reality** — declared `@capacitor/core ^8.x` / `@capacitor/cli ^8.x` matches tech-stack
   `frontend/capacitor/capacitor-8.md` (L3).

6. **independent-core** — yes: the Capacitor app is a distinct native container/core from the web Angular
   workspace and the backend; device persistence goes to `persistence.capacitor-storage` (declared, not yet
   deployed — honest gap).

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
