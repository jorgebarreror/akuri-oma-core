---
file: propose.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: PROPOSE
summary: Your job: PROPOSE the REAL design system for `akuri-front`. You are the PROBABILISTIC proposer; the
---

# Proposer — how-to-ds-populate (engineering)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Your job: PROPOSE the REAL design system for `akuri-front`. You are the PROBABILISTIC proposer; the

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

WRITE INFO: Your job: PROPOSE the REAL design system for `akuri-front`. You are the PROBABILISTIC proposer; the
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

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
