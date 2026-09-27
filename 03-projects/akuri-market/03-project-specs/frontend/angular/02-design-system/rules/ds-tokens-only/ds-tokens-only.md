# Rule — ds-tokens-only (no hardcoded styling)

> File: 03-project-specs/frontend/angular/02-design-system/rules/ds-tokens-only/ds-tokens-only.md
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