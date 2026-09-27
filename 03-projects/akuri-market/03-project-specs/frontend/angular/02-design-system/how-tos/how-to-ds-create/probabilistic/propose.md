# Proposer — how-to-ds-create

Your job: PROPOSE the design-system skeleton for `akuri-front`. You are the PROBABILISTIC
proposer; the co-located `deterministic/build.py` GUARANTEES after you (idempotent creation of
tokens/theme/fonts/components + styles.css wiring).

## what to propose
- `design-system/`: tokens.css (CSS custom properties) + theme.css (Tailwind-4 `@theme` block)
  + index.ts.
- `fonts/`: font-faces.css + assets/ + index.ts.
- `components/`: standalone OnPush components (design-button, design-card) + index.ts barrel.
- `styles.css` importing the tokens (single source of theming).

## conditions of entry you must honor
- A bootstrapped + laid-out workspace exists (`src/shared/design/` present). If not → do NOT
  propose.
- Tailwind-4 configured (design-system-consumption + styling-css-tailwind rules): pure CSS, no
  SCSS, tokens drive theming.

## gate you must satisfy
- `deterministic/check.py <how-to.md>` PASS (exit 0).
- `deterministic/build.py --root <monorepo> --instance <name>` exit 0 when executed.