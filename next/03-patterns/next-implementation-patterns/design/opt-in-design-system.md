---
file: opt-in-design-system.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: PATTERN_OPT_IN_DESIGN_SYSTEM
summary: The Next.js opt-in design system — the container spine (DsContainer kind=) is
  non-invasive by default; styling is opt-in per container/section, bound to tokens.
category: design
---

# PATTERN — opt-in-design-system (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the reusable shape of the design layer: a non-invasive container spine plus
semantic tokens; styling is opt-in, never baked into the structure.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=NESTED_CONTAINERS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=OPT_IN_STYLING.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-THE-SHAPE

WRITE INFO: the spine is `page → area → row|block → section → subsection → content`
rendered with `DsContainer kind=`; the look is a group of tokens, never raw values.
Switching DS or theme = re-binding tokens. Guaranteed by `ds-tokens-only`,
`container-kind-declared` and `area-role-named`; the contract is `ds.contract.json`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the pattern holds when the design-area gates pass.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
