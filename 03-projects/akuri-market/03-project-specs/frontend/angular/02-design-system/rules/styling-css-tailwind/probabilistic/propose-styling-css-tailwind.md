# Proposer — styling-css-tailwind

Propose a rule:the akuri-front styling model is fixed — **plain CSS** + **Tailwind CSS 4**
(PostCSS-based), token-driven:
- Styling MUST use plain CSS (`--style=css` at `ng new`) — NO SCSS/SASS/LESS anywhere
  (no `.scss`, `.sass`, `.less`).
- Tailwind 4 wired PostCSS-style:`postcss.config.js` with the `@tailwindcss/postcss` plugin,
  and `@import "tailwindcss";` at the top of `src/styles.css`.
- Tailwind 4 theming is CSS-first:design tokens (CSS custom properties) exposed to Tailwind
  via a v4 `@theme { }` block (no tailwind.config.js needed).
- Components and pages style with design tokens (`var(--ds-*)`) + Tailwind utilities; custom
  colors/spacing/radii MUST come from tokens, never hardcoded ad-hoc.
- Global entry styling lives in `src/styles.css` (single global stylesheet).

The rule MUST contain a `> File:` header, a MUST statement, its canonical keyword
(styling-css-tailwind/CSS/Tailwind/postcss/tokens), its gate (connection-checker,audit),and NO
placeholders.. Gate: `deterministic/check-styling-css-tailwind.py <rule.md>` exit 0 PASS / 1 FAIL.