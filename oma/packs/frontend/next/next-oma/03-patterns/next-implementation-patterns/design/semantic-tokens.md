---
file: semantic-tokens.md
doc-type: PATTERN
level: L3
area: A2
position: 2
title: PATTERN_SEMANTIC_TOKENS
summary: Semantic tokens — every visual value is a token with a meaning, never a literal;
  the component reads the meaning, the theme supplies the value.
category: design
---

# PATTERN — semantic-tokens (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: components speak in meaning (`--ds-color-surface`), the theme supplies values.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=TOKEN_CONTRACT.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SEMANTIC_TOKENS.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-THE-SHAPE

WRITE INFO: a semantic token names a role, not a color. Switching DS/theme re-binds tokens.

```css
.card { background: var(--ds-color-surface); color: var(--ds-color-on-surface); }
/* NOT: background: #ffffff; */
```

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the pattern holds when `ds-tokens-only` passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
