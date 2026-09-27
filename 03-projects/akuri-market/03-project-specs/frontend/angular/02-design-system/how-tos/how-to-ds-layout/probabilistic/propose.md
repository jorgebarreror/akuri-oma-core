---
file: propose.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: PROPOSE
summary: Propose the how-to to add ONE design-system layout PRIMITIVE (layout / container / row / section
---

# Proposer — how-to-ds-layout

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Propose the how-to to add ONE design-system layout PRIMITIVE (layout / container / row / section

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

WRITE INFO: Propose the how-to to add ONE design-system layout PRIMITIVE (layout / container / row / section
/ subsection) under `src/shared/design/components/layout/` (the layout CATEGORY inside
components):

- Standalone + OnPush, selector `ds-<primitive>` (universal, no product prefix).
- Carries NO page-specific logic — pure structural element; page decides position (outside-in).
- Styling uses ONLY design tokens (`var(--ds-*)`) + Tailwind; no hardcoded values; spacing from
  layout domain, surfaces from surfaces domain, never mixed.
- Container supports header/body/footer/aside roles as a parametrizable input.
- Section supports optional subsections.
- Exported in components/layout/index.ts (category barrel), re-exported by components/index.ts.
- New tokens added first via how-to-ds-token.

The how-to MUST contain a `> File:` header, its purpose, architecture, engineering, preconditions,
steps, gate and invocation. Gate: `deterministic/check.py <how-to.md>` exit 0 PASS / 1 FAIL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
