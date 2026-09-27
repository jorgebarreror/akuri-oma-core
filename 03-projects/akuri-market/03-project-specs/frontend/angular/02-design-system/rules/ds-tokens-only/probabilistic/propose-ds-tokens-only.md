# Proposer — ds-tokens-only

Propose a rule: the design system and every surface consuming it are styled EXCLUSIVELY through
design tokens. No hardcoded visual value:

- Colors MUST come from `var(--ds-*)`; raw hex/rgb/hsl/oklch literals in CSS or inline styles
  are forbidden in components, pages, layouts, showcase.
- Spacing, sizing, radii, borders MUST use `--ds-space-*`, `--ds-radius-*`, `--ds-size-*`;
  magic numbers are forbidden.
- Typography MUST use `--ds-font-*` / `--ds-text-*`; no literal font declarations.
- Durations/easing MUST use `--ds-duration-*` / `--ds-ease-*`; no raw transition values.
- A missing token is added to its domain file FIRST (ds-tokens-domain-files), then used.
- Token NAMES are semantic (role), not literal (value): `--ds-color-brand-primary` not
  `--color-brand-blue`. The name is stable across themes/projects; only the value changes.

Why: hardcoded styling defeats theming (light/dark), rebranding, and cross-project reuse. Tokens
are the single source of the look & feel. The rule MUST contain a `> File:` header, a MUST
statement, its canonical keyword (ds-tokens-only/tokens), its gate (connection-checker, audit),
and NO placeholders. Gate: `deterministic/check-ds-tokens-only.py <rule.md>` exit 0 PASS / 1 FAIL.