# Tech-Stack — Capacitor 8 (frontend, mobile wrapper

> File: 01-tech-stack/frontend/capacitor/capacitor-8.md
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