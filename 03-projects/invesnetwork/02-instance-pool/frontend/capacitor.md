# Instance Pool — invesnetwork-capacitor (frontend, mobile wrapper — REAL)

> File: 02-instance-pool/frontend/capacitor.md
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