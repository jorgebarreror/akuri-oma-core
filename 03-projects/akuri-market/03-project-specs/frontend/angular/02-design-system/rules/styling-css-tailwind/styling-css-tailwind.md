---
file: styling-css-tailwind.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: STYLING_CSS_TAILWIND
summary: The akuri-front styling model is fixed: **plain CSS** + **Tailwind CSS 4** (PostCSS-based),
category: styling-css-tailwind
scope: the styling-css-tailwind specification
---

# Rule — styling-css-tailwind (plain CSS + Tailwind 4)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: The akuri-front styling model is fixed: **plain CSS** + **Tailwind CSS 4** (PostCSS-based),

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: see the technology sections of this repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > File: 03-project-specs/frontend/angular/02-design-system/rules/styling-css-tailwind/styling-css-tailwind.md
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

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
