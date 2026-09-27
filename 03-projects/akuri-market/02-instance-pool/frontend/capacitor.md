# Instance Pool — Capacitor (frontend, mobile wrapper)

> File: 02-instance-pool/frontend/capacitor.md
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