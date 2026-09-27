# Proposer — how-to-configure-transloco-i18n

Propose the how-to to configure Transloco i18n for an app instance (same pattern as
AkuriMarket-platform apps):

- App-wide Transloco (`provideTransloco` + `provideTranslocoLoader`), langs `en`/`es`,
  default/fallback `en`, re-render on change, prod-mode aware.
- HTTP loader reading `/assets/i18n/<lang>.json`.
- Per-page/module translation files: each page owns `i18n/en.json` + `i18n/es.json`; top-level
  keys unique project-wide (page/module scope); merge tool fails on collisions.
- `tools/i18n-merge.js` consolidates all `**/i18n/{lang}.json` into `public/assets/i18n/{lang}.json`;
  wired into `prebuild`/`prestart`.
- App-owned `LanguageStateService` implements the design-system `ILanguageService` and satisfies
  the `LANGUAGE_SERVICE` token, enabling the `ds-fab` language toggle.
- Language interceptor adds `Accept-Language` / `X-App-Language` to every request.
- Global namespaces (APP, DS, common) live in `core/i18n/`.

The how-to MUST contain a `> File:` header, its purpose, architecture, engineering, preconditions,
steps, gate and invocation. Gate: `deterministic/check.py <how-to.md>` exit 0 PASS / 1 FAIL.