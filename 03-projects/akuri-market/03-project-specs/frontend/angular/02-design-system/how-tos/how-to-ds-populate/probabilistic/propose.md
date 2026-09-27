# Proposer — how-to-ds-populate (engineering)

Your job: PROPOSE the REAL design system for `akuri-front`. You are the PROBABILISTIC proposer; the
co-located `deterministic/build.py` GUARANTEES after you (placeholders → real tokens/theme/fonts/components).

## what to propose
- Real design tokens organized ONE DOMAIN PER FILE under `tokens/` (brand, status, surfaces,
  typography, effects, layout, forms, components, design-mode) — semantic names, no cross-domain,
  surfaces contrast-paired (ds-tokens-only, ds-tokens-domain-files).
- Tailwind-4 `@theme { }` mapping in `theme.css`.
- Real `@font-face` declarations + assets in `fonts/`.
- Real standalone OnPush components in `components/` (each exported in the barrel), styled ONLY
  with tokens + Tailwind utilities.

## conditions of entry you must honor
- The design-system SKELETON exists (tokens/index.css + components/index.ts). If not → do NOT
  propose; report that how-to-ds-create must run first.
- Tailwind-4 configured (postcss.config.js + styles.css import).
- No SCSS/SASS/LESS; components use ONLY tokens + Tailwind (design-system-consumption +
  styling-css-tailwind rules); universal `ds-` prefix (ds-tokens-universal).

## gate you must satisfy
- `deterministic/check.py <how-to.md>` PASS (exit 0).
- `deterministic/build.py --root <monorepo> --instance <name>` exit 0 when executed.