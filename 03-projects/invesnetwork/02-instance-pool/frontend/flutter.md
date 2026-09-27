---
file: flutter.md
doc-type: INSTANCE
level: L4
area: A2
position: 1
title: FLUTTER
summary: invesnetwork_mobile (Flutter app for the InvesNetwork surface),
layer: frontend
technology: flutter
instance: invesnetwork_mobile (Flutter app for the InvesNetwork surface),
repo-location: invesnetwork-monorepo/invesnetwork_mobile/ and
path: invesnetwork-monorepo/invesflow-mobile/
entry-point: lib/main.dart in each app (Dart entry); pubspec.yaml declares the app + its
status: declared
ruleset: [invesnetwork-angular-page]
---

# Instance Pool — Flutter (frontend, mobile)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: 1. **instance** — the Flutter mobile apps, first-class mobile frontends DISTINCT from the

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

WRITE INFO: > File: 02-instance-pool/frontend/flutter.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4
> **Status: DEPRECATED — NOT ACTIVE.** This instance is NOT part of the active pool. The active web
> frontend is `invesnetwork-platform` (see `frontend/invesnetwork-platform.md`). Kept for reference only.

## Fields

1. **instance** — the Flutter mobile apps, first-class mobile frontends DISTINCT from the
   Capacitor-wrapped Angular mobile surfaces (`frontend.flutter.mobile` in the L3 stack). Two real
   apps:
   - `invesnetwork_mobile` (Flutter app for the InvesNetwork surface),
   - `invesflow-mobile` (Flutter app for the invesflow surface).
   Native-independent UI on Android + iOS + web/desktop targets.

2. **repo-location** — `invesnetwork-monorepo/invesnetwork_mobile/` and
   `invesnetwork-monorepo/invesflow-mobile/`.

3. **entry-point** — `lib/main.dart` in each app (Dart entry); `pubspec.yaml` declares the app + its
   Dart SDK environment; platform sources under `android/`, `ios/`, (`web/`, `linux/`, `macos/`,
   `windows/`).

4. **naming** — apps named by their package `name:` in `pubspec.yaml`: `invesnetwork_mobile` and
   `invesflow_mobile`; state via riverpod; navigation via go_router.

5. **version-reality** — Flutter SDK 3.x line: Dart SDK `^3.11.1` (`invesnetwork_mobile/pubspec.yaml`)
   and `^3.12.2` (`invesflow-mobile/pubspec.yaml`). Matches tech-stack `frontend/flutter/flutter-3.md`
   (L3).

6. **independent-core** — yes: each Flutter app is an independent native core, separate from the
   Angular/Capacitor frontends and from the backend; it consumes `backend.nestjs.api` via a generated
   SDK client and may use `persistence.firestore` + Firebase auth.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
