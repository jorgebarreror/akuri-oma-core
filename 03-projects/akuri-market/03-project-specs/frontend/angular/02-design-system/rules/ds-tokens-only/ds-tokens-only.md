---
file: ds-tokens-only.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: DS_TOKENS_ONLY
summary: The design system and every surface that consumes it (pages, layouts, showcase, components) MUST
category: ds-tokens-only
scope: the ds-tokens-only specification
---

# Rule — ds-tokens-only (no hardcoded styling)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: The design system and every surface that consumes it (pages, layouts, showcase, components) MUST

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

WRITE INFO: > File: 03-project-specs/frontend/angular/02-design-system/rules/ds-tokens-only/ds-tokens-only.md
> Level: L4 (per-technology) · Gate: connection-checker (styling audit) · Kind: rule (boundary)

The design system and every surface that consumes it (pages, layouts, showcase, components) MUST
be styled EXCLUSIVELY through design tokens. No visual value (color, spacing, radius, shadow,
font, size, duration) is ever written ad-hoc in a component, page, layout or showcase.

- Colors (fill, text, border, gradient stops, shadows) MUST come from a design token
  (`var(--ds-*)`) — NEVER a raw hex/rgb/hsl/oklch literal in component/page/layout CSS or in
  inline `style="color:#…"`. — MUST
- Spacing, sizing, radii and borders MUST use tokens (`--ds-space-*`, `--ds-radius-*`,
  `--ds-size-*`) — NO magic numbers (e.g. `padding: 17px`, `width: 242px`, `rounded-full`
  with a literal value) in the design system. — MUST
- Typography MUST use the typography tokens (`--ds-font-*`, `--ds-text-*`) — no ad-hoc
  `font-size` / `font-family` / `line-height` literals in the design system. — MUST
- Durations and easing MUST use the effects tokens (`--ds-duration-*`, `--ds-ease-*`) — no raw
  `transition: all 300ms` / hardcoded keyframes values. — MUST
- A visual value that is not yet a token MUST be added to its domain file (see
  ds-tokens-domain-files) BEFORE being used; the token is the single source. — MUST
- Token NAMES MUST describe the semantic USE, never the visual VALUE. A token is named by its
  role in the interface (`--ds-color-brand-primary`, `--ds-color-surface-body`,
  `--ds-text-heading`), NEVER by a literal color/style (`--color-brand-blue`, `--color-surface-dark`,
  `--font-size-16`). The same role MUST keep the same name across themes (light/dark) and across
  projects — only its value changes. — MUST
- Exceptions are a methodology decision, never a per-component freedom. — MUST

## deterministic

Co-located `deterministic/check-ds-tokens-only.py`: scans the design system and surface sources
for hardcoded color/spacing/typography/effect literals (hex, rgb, hsl, oklch, magic px) outside
`tokens/` files, and verifies every `var()` reference targets an existing token. Exit 0 PASS /
1 FAIL.

## probabilistic

Co-located `probabilistic/propose-ds-tokens-only.md`: proposes the rule (hardcoded styling
defeats theming, dark mode, rebranding and cross-project reuse).

## map

Audited by the `ds-tokens-only` rule gate during architecture → engineering → functionality.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
