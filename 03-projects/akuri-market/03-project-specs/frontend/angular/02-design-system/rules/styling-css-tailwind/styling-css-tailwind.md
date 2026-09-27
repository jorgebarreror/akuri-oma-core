# Rule — styling-css-tailwind (plain CSS + Tailwind 4)

> File: 03-project-specs/frontend/angular/02-design-system/rules/styling-css-tailwind/styling-css-tailwind.md
> Level: L4 (per-technology) · Gate: connection-checker (styling audit) · Kind: rule (boundary)

The akuri-front styling model is fixed: **plain CSS** + **Tailwind CSS 4** (PostCSS-based),
token-driven. No other styling preprocessor/solution is allowed in the instance.

- Styling MUST use plain CSS (`--style=css` at `ng new`) — NO SCSS/SASS/LESS anywhere in
  akuri-front (no `.scss`, `.sass`, `.less`, no `@use`/`@import` SCSS syntax). — MUST
- Tailwind 4 is wired PostCSS-style: `postcss.config.js` with the `@tailwindcss/postcss`
  plugin,and `@import "tailwindcss";` at the top of `src/styles.css`. — MUST
- Tailwind 4 theming is CSS-first:design tokens (CSS custom properties) are exposed
  to Tailwind via a v4 `@theme { }` block (no `tailwind.config.js` needed in v4). — MUST
- Components and pages style with design tokens (`var(--ds-*)`) + Tailwind utilities;
  custom colors/spacing/radii MUST come from tokens, never hardcoded ad-hoc. — MUST
- Global entry styling lives in `src/styles.css` (CSS, single global stylesheet).. — MUST

Exceptions are a methodology decision, not a per-page freedom. — MUST