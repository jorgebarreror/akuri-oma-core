---
file: ds-incorporation.md
doc-type: PATTERN
level: L3
area: A2
position: 4
title: PATTERN_DS_INCORPORATION
summary: Design-system incorporation — the DS enters AFTER the structure and is
  non-invasive by default (0 padding/margin/surface); styling is opt-in per container or
  section.
category: design
---

# PATTERN — ds-incorporation (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the DS preserves the original design: the spine is neutral, styling is opt-in.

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

WRITE INFO: the container/section is neutral by default; a `variant` or a local class adds
the look, so converting a design does not fight the DS.

```tsx
<DsContainer kind="section" variant="padded">…</DsContainer>
```

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the pattern holds when `container-kind-declared` and `ds-tokens-only` pass.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
