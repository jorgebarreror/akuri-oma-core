---
file: capacitor.md
doc-type: INSTANCE
level: L4
area: A2
position: 1
title: CAPACITOR
summary: invesnetwork-mobile (Android + iOS wrapper around the main invesnetwork web surface),
layer: frontend
technology: capacitor
instance: invesnetwork-mobile (Android + iOS wrapper around the main invesnetwork web surface),
repo-location: invesnetwork-monorepo/invesnetwork-capacitor/, apps under
path: invesnetwork-mobile/
entry-point: each app's capacitor.config.{ts,json}; native platform sources under
status: production
ruleset: [invesnetwork-angular-page]
---

# Instance Pool — invesnetwork-capacitor (frontend, mobile wrapper — REAL)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: 1. **instance** — the Capacitor native wrappers around the Angular web surfaces, one workspace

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
> **Role: ACTIVE instance (REAL).** The Capacitor native wrappers are still in use in the new
> version. Mobile surface of the ecosystem, distinct from the web frontend
> `invesnetwork-platform` (see `frontend/invesnetwork-platform.md`).

## Fields

1. **instance** — the Capacitor native wrappers around the Angular web surfaces, one workspace
   hosting THREE mobile apps (`frontend.capacitor.*` in the L3 stack):
   - `invesnetwork-mobile` (Android + iOS wrapper around the main `invesnetwork` web surface),
   - `invesnetwork-public-mobile` (wrapper around the public surface),
   - `invesnetwork-legal-mobile` (wrapper around the legal pages surface).
   They make the web apps run natively on Android + iOS; all logic stays in Angular.

2. **repo-location** — `invesnetwork-monorepo/invesnetwork-capacitor/`, apps under
   `invesnetwork-mobile/`, `invesnetwork-public-mobile/`, `invesnetwork-legal-mobile/`.

3. **entry-point** — each app's `capacitor.config.{ts,json}`; native platform sources under
   `android/` and `ios/` per app; `GoogleService-Info.plist` / `google-services.json` at the
   workspace root feed the mobile platform config.

4. **naming** — apps named `<surface>-mobile`; shared Capacitor version carried in
   `invesnetwork-platform/package.json` (`@capacitor/*`); canonical platform files `capacitor.config.*`,
   `android/`, `ios/`.

5. **version-reality** — declared `@capacitor/core ^8.4.1` / `@capacitor/cli ^8.4.1` (each app
   `package.json` reports `1.0.0`; the shared Capacitor band is `^8.4.1`). Band 8 matches
   tech-stack `frontend/capacitor/capacitor-8.md` (L3).

6. **independent-core** — yes: each Capacitor app is a distinct native container/core from the web
   Angular workspace and from the Flutter mobile app; device persistence goes to
   `persistence.capacitor-storage` (not to the server DB).

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
