---
file: propose-styling-css-tailwind.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE_STYLING_CSS_TAILWIND
summary: Propose a rule:the akuri-front styling model is fixed — **plain CSS** + **Tailwind CSS 4**
category: probabilistic
scope: the probabilistic specification
---

# Proposer — styling-css-tailwind

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Propose a rule:the akuri-front styling model is fixed — **plain CSS** + **Tailwind CSS 4**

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

WRITE INFO: Propose a rule:the akuri-front styling model is fixed — **plain CSS** + **Tailwind CSS 4**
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

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
