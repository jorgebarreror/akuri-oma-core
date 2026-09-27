---
file: propose.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: PROPOSE
summary: Propose the how-to to configure Transloco i18n for an app instance (same pattern as
---

# Proposer — how-to-configure-transloco-i18n

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Propose the how-to to configure Transloco i18n for an app instance (same pattern as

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

WRITE INFO: Propose the how-to to configure Transloco i18n for an app instance (same pattern as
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

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
