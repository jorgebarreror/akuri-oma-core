---
file: semantic-tokens.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: SEMANTIC_TOKENS
summary: Raw colors, px sizes and magic values scattered in page styles make the UI impossible
category: design
---

# AI-06 Semantic Tokens — Implementation Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Raw colors, px sizes and magic values scattered in page styles make the UI impossible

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

WRITE INFO: > Level L4 · Arena A3 · Governs `shared/design/tokens/` + `theme.css` · Type: implementation

## Problem

Raw colors, px sizes and magic values scattered in page styles make the UI impossible
to re-theme, break dark mode, and cannot be audited mechanically. Akuri-OMA requires
**semantic tokens** as the single vocabulary for every visual decision.

## When to use it

Any style in the app — page, section, ds-* component, ux-* component — uses tokens
only. Hardcoded colors/spacing are forbidden.

## Solution / implementation in this stack

**Two-tier token architecture** — primitives (WHAT exists) → composites (HOW the UI
uses them) — declared in `tokens/index.css`:

```
tokens/
  index.css                      ← barrel: primitives FIRST, composites after
  primitives/                    ← define WHAT exists; self- or colors.css-referenced
    colors.css                   ← single source of truth for every color (anchors + 50–950 scales)
    gradients.css  typography.css  effects.css  shadows.css  spacing.css
  composites/                    ← define HOW the UI uses primitives (may reference downward)
    surfaces.css  status.css  forms.css  data-viz.css  design-mode.css
    components/                  ← per-component slot tokens, one file per element
```

**Layer rule** (enforced by `tools/check-colors.mjs`): a primitive NEVER references a
composite; composites reference primitives (and other composites) downward only.
`colors.css` MUST stay first in the barrel.

**Allowed vocabulary** (ÁREA B contract, `how-to-conform-design-system`):
- Allowed semantic tokens: `--ds-*` and `--color-*`. Legacy `--oma-*` are FORBIDDEN.
- Raw colors FORBIDDEN except `#FFFFFF #000000 transparent currentColor inherit`.
- Raw color patterns (`rgb(`, `rgba(`, `hsl(`, `oklch(`) are never allowed in styles.
- Opacity/tonality interpolation via `color-mix(in oklab, var(--color-*) 50%, transparent)`.

Real A3 usage in sections (`sections/passport-launcher-body-welcome.section.ts`):

```html
<span … style="background: var(--ds-bg-field); color: var(--ds-color-focus);">…</span>
<p … style="color: var(--ds-text-muted)">{{ … | transloco }}</p>
```

`theme.css` maps token domains to the active theme (light/dark). Dark mode is a
`data-theme-mode="dark"` attribute hook consumed via `:host-context([data-theme-mode="dark"])`
+ `color-mix()` — never new raw dark palettes (`how-to-conform-design-system` STEP D5).

Invariants (MUST):
1. Every style value is a token: no hex/rgb/hsl literals, no magic px outside the
   spacing/token scale, no raw color functions.
2. Two-tier direction is enforced: primitives never reference composites.
3. `colors.css` is the single source of truth for color; nothing defines a color
   elsewhere.
4. Dark mode only via the theme hook + `color-mix()`, no duplicate palettes.

## Out of scope / limits

- Creating a new token is `how-to-ds-token` (A2 `02-design-system/how-tos`); this doc
  defines the architecture and allowed vocabulary.
- Token-driven DS components (consumers) are AI-05.
- Theme switching runtime (`ThemeService`) is AI-05 system services.

## Deterministic gate and status

- `check-semantic-tokens` (ÁREA B) + `tools/check-colors.mjs` (token layer rule) —
  both read the DS contract; listed in `how-to-conform-design-system` Definition of done
  alongside `check-no-hardcode` and `check-dark-mode`.
- A2 reference rules: `ds-tokens-only`, `ds-tokens-universal`, `ds-tokens-domain-files`
  (`example-market/…/02-design-system/rules/`).
- **Status:** ✅ in use — full two-tier set under `shared/design/tokens/`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
