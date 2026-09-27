---
file: propose-ds-tokens-universal.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE_DS_TOKENS_UNIVERSAL
summary: Propose a rule: the design system is UNIVERSAL and PARAMETRIZABLE — exportable to other
category: probabilistic
scope: the probabilistic specification
---

# Proposer — ds-tokens-universal

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Propose a rule: the design system is UNIVERSAL and PARAMETRIZABLE — exportable to other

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

WRITE INFO: Propose a rule: the design system is UNIVERSAL and PARAMETRIZABLE — exportable to other
projects, re-parameterizable through a single configuration surface, never coupled to a product:

- No product-specific names/prefixes (e.g. `oma-`); generic `ds-` prefix for tokens and
  selectors.
- Brand values (palette/fonts/radii/spacings) are NOT hardcoded; injected from a single
  replaceable configuration surface (the `brand` color category in `tokens/primitives/colors.css` — `--ds-color-brand-<role>` anchors — + a theme entry point).
- Same code consumable by multiple instances/surfaces and reusable in another project by
  re-parameterizing the surface.
- Primitives are implemented against the tokens, so the same implementation renders differently
  per theme/project without code change.
- Consumers configure the surface and compose; they never modify the system internals.
- Product-specific styling is expressed as tokens, never as ad-hoc patches.

Why: a universal, parametrizable design system is reusable across products and projects — the
same look & feel code, different values. The rule MUST contain a `> File:` header, a MUST
statement, its canonical keyword (ds-tokens-universal/universal/parametrizable/exportable), its
gate (structure-checker, portability audit), and NO placeholders. Gate:
`deterministic/check-ds-tokens-universal.py <rule.md>` exit 0 PASS / 1 FAIL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
