# design-system docs

Documentation for the embedded design system:

- `tokens/` — the token tiers (primitives + composites); the single source of the look.
- `theme.css` — the Tailwind 4 `@theme` bridge (tokens → utilities).
- `components/` — the `Ds*` primitives (`taxonomy.md` lists them by block).
- `system/` — the runtime providers (theme · FAB · notifications · device).
- `showcase/Showcase.tsx` — a gallery of the components.

Rule: components never hardcode a value; they read tokens (`ds-tokens-only`).
