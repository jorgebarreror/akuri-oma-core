# Proposer — ds-tokens-domain-files

Propose a rule: design tokens are organized by DOMAIN in a TWO-TIER layout under the tokens
directory. No monolithic token file:

- Tier 1 PRIMITIVES (`tokens/primitives/`) — what EXISTS: `colors.css` (single source of every
  color: anchors + 50–950 oklab scales, `--ds-color-<categoría>-<uso>[-<tonalidad>]`, categorías
  brand/design/state/tooling), `gradients.css` (`--ds-gradient-<from>-to-<to>`), `typography.css`,
  `effects.css`, `shadows.css`, `spacing.css`.
- Tier 2 COMPOSITES (`tokens/composites/`) — how the UI uses the primitives: `surfaces.css`
  (borders/radii), `status.css` (success/warning/danger/info/neutral), `forms.css`, `components/`
  (ONE FILE PER ELEMENT: button/card/input/badge/...), `data-viz.css`, `design-mode.css`.
- Layer rule: a primitive NEVER references a composite; composites reference downward only. A
  color literal NEVER appears outside `primitives/colors.css` (gate `tools/check-colors.mjs`).
- No domain mixing: each domain file contains ONLY its own tokens (brand never mixed with
  effects/status; status/operation never mixed with brand/surfaces; etc.).
- Each token lives in exactly ONE domain, named `--ds-<domain>-<role>-<modifier>`, semantic
  (ds-tokens-only). Role names are roles (primary/secondary/accent/contrast/neutral), never
  literal colors (blue/gray/dark/light).
- Contrast pairing: every background token is paired with its foreground (`*-on-*` / `*-fg`)
  counterpart; the pair MUST contrast (no light-on-light, no dark-on-dark).

Why: the two-tier domain layout keeps the token set navigable, parametrizable per concern,
exportable to other projects (a project adopts only the domains it needs), and enforces a strict
layer rule (primitives never depend on composites). The rule MUST contain a `> File:` header, a
MUST statement, its canonical keyword (ds-tokens-domain-files/domain/tokens), its gate
(structure-checker, audit), and NO placeholders. Gate:
`deterministic/check-ds-tokens-domain-files.py <rule.md>` exit 0 PASS / 1 FAIL.