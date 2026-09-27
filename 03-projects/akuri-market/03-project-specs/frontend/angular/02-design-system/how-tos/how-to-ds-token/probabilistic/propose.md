# Proposer — how-to-ds-token

Propose the how-to to ADD ONE design token to its TIER + domain file under
`src/shared/design/tokens/`:

- Name is semantic (role, not value): `--ds-color-brand-primary`, `--ds-surface-card`,
  `--ds-status-success`, `--ds-duration-fast`. Never `--ds-color-…-blue`.
- Added to its OWN tier + domain file only: primitives (colors/gradients/typography/effects/
  shadows/spacing) or composites (surfaces/status/forms/components/data-viz/design-mode); never
  mix domains.
- Background/surface tokens are contrast-paired with their `-on-`/`-fg` counterpart in the same
  file.
- Consumers use `var(--ds-…)`; the token is the single source.
- The token is added BEFORE any consumer uses it.

The how-to MUST contain a `> File:` header, its purpose, architecture, engineering, preconditions,
steps, gate and invocation. Gate: `deterministic/check.py <how-to.md>` exit 0 PASS / 1 FAIL.