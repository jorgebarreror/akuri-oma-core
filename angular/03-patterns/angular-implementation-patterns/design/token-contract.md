---
file: token-contract.md
doc-type: PATTERN
level: L3
area: A2
position: 4
title: TOKEN_CONTRACT
summary: Every element and component is semantically coupled to the initial tokens; the
  whole look (borders, corners, shadows, colors, typography) is a small group of token
  files, so switching DS or theme is re-binding those files — the components never change.
category: design
---

# TOKEN_CONTRACT — semantic coupling and DS/theme switching

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the token contract that lets the whole look change by editing a small group of files.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular (the norm is OMA-wide).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SINGLE_SOURCE_OF_TRUTH (tokens are the source).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SEMANTIC_COUPLING; DESIGN_PATTERN=SWAPPABLE_BINDING.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > Level L3 · Governs the token layer · Type: norm

> **Todo elemento y componente está acoplado SEMÁNTICAMENTE a los tokens iniciales.
> Cambiar la especificación de tokens cubre bordes, esquinas, sombras, colores y
> tipografía; cambiar de DS o de tema es re-vincular un grupo pequeño de archivos.**

## The contract

- **Semantic slots** are the stable interface: `--ds-color-*`, `--ds-border-*`,
  `--ds-radius-*`, `--ds-shadow-*`, `--ds-font-*`/typography, `--ds-space-*`, effects.
- **Every element/component references ONLY slots**, never a literal value
  (no hex, no rgb, no px hardcoded). The slots are named **by role/use**, not by value.
- **The look is a small group of files**: the token definitions
  (`design/tokens/primitives/*`, `design/tokens/composites/*`) plus the theme binding
  (`theme.css`, the Tailwind-4 `@theme` block). Everything else depends on them.

## What a token change covers

| Change | Edited in | Ripples through |
|---|---|---|
| **colors** | `tokens/.../colors.css` (+ `status`, `surfaces`) | utilities, components, states |
| **borders** | `tokens/.../effects.css` / `--ds-border-*` | every bordered surface |
| **corners (radius)** | `--ds-radius-*` | every rounded container/component |
| **shadows** | `tokens/primitives/shadows.css` | every elevated surface |
| **typography** | `tokens/primitives/typography.css` | every text style |

One alteration, the whole system updates together.

## Switching DS or theme (one mechanism)

Because the **principal elements are equivalent** (the same semantic slots) and everything
else depends on the small file set, a switch is **re-binding**, never re-writing components:

- **Theme switch** (light/dark, named theme): `ThemeService` swaps `themeName`/`themeMode`
  → the CSS variables are re-applied to the DOM (already implemented).
- **DS switch**: provide a **new binding** of the SAME semantic slots (a token pack); the
  components and pages do not change. The principal elements map 1:1 to the slots.

## Invariants (MUST)

1. No literal visual value in any element/component; only semantic slots.
2. The slots are named by role, never by value or product.
3. The whole look is editable through the small token file group + the theme binding.
4. A DS/theme switch re-binds tokens; it never edits components.

## Evidence

`design/tokens/primitives/*` + `design/tokens/composites/*` · `design/tokens/index.css` ·
`design/tokens/.../theme.css` (`@theme`) · `design/system/services/theme.service.ts`
(`applyToDOM`, `themeName`/`themeMode`).

## Out of scope / limits

- Which tokens exist per domain is `semantic-tokens.md`; the catalogue is `design-system.md`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the contract holds when no element uses a literal visual value and the whole
look changes by editing only the token files + the theme binding.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
