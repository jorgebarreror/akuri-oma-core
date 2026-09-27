# Tech-Stack — Flutter 3 (frontend, mobile)

> File: 01-tech-stack/frontend/flutter/flutter-3.md
> Produced by: how-to-write-a-tech-stack.template.md
> Level: L3

Fill this form to produce a conforming tech-stack artifact.

## Fields

1. **technology** — the implementation actually used
   - `frontend.flutter.mobile` — Flutter, a first-class mobile frontend (distinct from the Capacitor-wrapped Angular mobile). Real instances: `invesnetwork_mobile/`, `invesflow-mobile/`.

2. **major-version** — real version read from the repo
   - 3 — Flutter SDK 3.x line (Dart SDK `^3.11.1` in `invesnetwork_mobile/pubspec.yaml`). File named `flutter-3.md`.

3. **layer** — persistence | backend | frontend
   - frontend.

4. **scope-role** — what this technology is FOR
   - Native-independent mobile UI (Android + iOS) for select products, distinct from the Capacitor-wrapped Angular mobile surfaces.

5. **capabilities** — what features may rely on it providing
   - Native widgets, riverpod state, go_router navigation, secure storage bridge (`flutter_secure_storage`), firebase auth/messaging.

6. **depends-on** — dependency registry
   - `backend.nestjs.api` (via `library.orval`-generated SDK or retrofit/Dio client); `persistence.firestore`; Firebase auth.

7. **canonical-files** — the technology-native file inventory (whitelist)
   - `pubspec.yaml`, `lib/main.dart`, `android/`, `ios/`.

8. **compliance** — the rule bricks that govern this tech, grouped per layer
   - frontend/mobile: flutter-instances, pubspec-deps, flutter-native-storage (`flutter_secure_storage`), state-management (riverpod).

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).