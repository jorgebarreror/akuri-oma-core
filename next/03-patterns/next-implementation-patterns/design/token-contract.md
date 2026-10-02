---
file: token-contract.md
doc-type: PATTERN
level: L3
area: A2
position: 3
title: PATTERN_TOKEN_CONTRACT
summary: The token contract — the whole look is a small group of files (tokens + theme);
  components never carry a literal and the DS is swappable.
category: design
---

# PATTERN — token-contract (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: swapping the design system or theme is re-binding tokens, never editing
components.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=TOKEN_CONTRACT.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=THEMEABLE_BY_TOKENS.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-THE-SHAPE

WRITE INFO: the look is `tokens.css` + `theme.css`; dark mode flips the same tokens under
`[data-theme-mode="dark"]`.

```css
:root { --ds-color-surface: var(--color-neutral-0); }
[data-theme-mode="dark"] { --ds-color-surface: var(--color-neutral-900); }
```

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the pattern holds when `ds-tokens-only` passes and no component carries a
literal.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
