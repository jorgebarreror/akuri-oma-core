# Proposer — ds-tokens-universal

Propose a rule: the design system is UNIVERSAL and PARAMETRIZABLE — exportable to other
projects, re-parameterizable through a single configuration surface, never coupled to a product:

- No product-specific names/prefixes (e.g. `oma-`); generic `ds-` prefix for tokens and
  selectors.
- Brand values (palette/fonts/radii/spacings) are NOT hardcoded; injected from a single
  replaceable configuration surface (the `brand` color category in `tokens/primitives/colors.css` — `--ds-color-brand-<role>` anchors — + a theme entry point).
- Same code consumable by multiple instances/surfaces and reusable in another project by
  re-parameterizing the surface.
- Primitives are implemented against the tokens, so the same implementation renders differently
  per theme/project without code change.
- Consumers configure the surface and compose; they never modify the system internals.
- Product-specific styling is expressed as tokens, never as ad-hoc patches.

Why: a universal, parametrizable design system is reusable across products and projects — the
same look & feel code, different values. The rule MUST contain a `> File:` header, a MUST
statement, its canonical keyword (ds-tokens-universal/universal/parametrizable/exportable), its
gate (structure-checker, portability audit), and NO placeholders. Gate:
`deterministic/check-ds-tokens-universal.py <rule.md>` exit 0 PASS / 1 FAIL.