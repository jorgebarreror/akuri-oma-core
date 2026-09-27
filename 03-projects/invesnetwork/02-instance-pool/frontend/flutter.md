# Instance Pool — Flutter (frontend, mobile)

> File: 02-instance-pool/frontend/flutter.md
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