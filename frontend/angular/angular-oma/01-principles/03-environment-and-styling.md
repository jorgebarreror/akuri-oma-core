---
file: 03-environment-and-styling.md
doc-type: PRINCIPLES
level: L3
area: A2
position: 4
title: PRINCIPLE_ENVIRONMENT_AND_STYLING
summary: How environments work (one file per target, consumed by the bootstrap) and how
  the CSS works (Tailwind 4 CSS-first over design tokens; tokens are the single source of
  the whole look).
---

# 03 — Environment and styling (CSS)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: how the app is configured per environment and how its look is wired with CSS + tokens.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular + CSS + Tailwind 4.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CONFIG_PER_ENVIRONMENT; ARCH_PATTERN=SINGLE_SOURCE_OF_TRUTH.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=CSS_FIRST_THEME.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > Two small, boring systems that must be boring forever

## A) Environments — one file per target

`src/environments/` holds one file per deployment target (`environment.ts` is the default,
plus `environment.develop.ts`, `environment.staging.ts`, `environment.prod.ts`,
`environment.deploy-dev.ts`). The build selects one; the bootstrap reads it:

- `app.config.ts` imports `environment` and wires **API base URL**, **feature keys**
  (e.g. Google Maps), **service-worker** settings, etc.
- **No secret is hardcoded** in the HTML; keys come from the environment (passed to the
  initializer at runtime).

Why: a single, explicit place per target; no hidden config; no keys in the markup.

## B) CSS — Tailwind 4 CSS-first over design tokens

There is **no SCSS/SASS/LESS**. The look is built in three layers, all CSS:

1. **Tailwind 4**, imported once:
   ```
   @import "tailwindcss";
   @import './app/shared/design/theme.css';      /* the @theme block: utilities → tokens */
   @import './app/shared/design/tokens/index.css'; /* the token definitions */
   @import './app/shared/design/fonts/font-faces.css';
   ```
   `styles.css` is the only global entry; components never re-import these.
2. **`theme.css` — the `@theme` block (Tailwind 4, CSS-first).** It maps utility names to
   tokens (`--color-primary-500: var(--ds-color-brand-primary-500);`), so utilities like
   `bg-primary-500`, `text-danger-700`, `border-info-300` exist and **all inherit from the
   tokens**. Changing a token changes every utility that points to it.
3. **`tokens/`** — the token definitions, by domain (`colors`, `typography`, `shadows`,
   `spacing`, `effects`, plus composites like `surfaces`, `status`, `forms`, `data-viz`).
   These are the **small group of files** the whole look depends on (see `token-contract`).

**Dark mode** is a Tailwind variant driven by a `data-theme`/`.dark` marker on `<html>`
(toggled by `ThemeService`):
```
@custom-variant dark (&:where([data-theme='dark'], [data-theme='dark'] *, .dark, .dark *));
```

**Global defaults come from tokens**, not from literals — `styles.css` sets the body
background, text color and font **from tokens**:
```
body { font-family: var(--ds-font-sans); color: var(--ds-surface-body-on); background: var(--ds-surface-body); }
```

## Why it is done this way

- **One source of truth**: the tokens. Change borders, corners, shadows, colors or
  typography in the token files → the whole system updates. Components never hold a
  literal value (`token-contract`).
- **Switch a DS or a theme by re-binding tokens**, not by rewriting components.
- **Few moving parts**: plain CSS + Tailwind; no preprocessor chain.

## Where this is enforced

`styling-css-tailwind`, `ds-tokens-only` (no literal visual value), `token-contract`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the styling holds when there is no preprocessor, `styles.css` is the only global
entry, every visual value is a token and dark mode is token-driven.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
