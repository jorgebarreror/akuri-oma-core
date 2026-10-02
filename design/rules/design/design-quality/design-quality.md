---
file: design-quality.md
doc-type: RULE
level: L3
area: A2
position: 1
title: DESIGN_QUALITY
summary: In any technology, UI must not carry AI-generated design anti-patterns; a
  deterministic, renderer-agnostic detector (own rules + optional Impeccable
  passthrough) reports them, so design quality is guaranteed, not eyeballed.
category: design
scope: Any UI artifact (page, component, markup, styles) in any technology; it does NOT own the design language (akuri-adl) nor the design system (the project DS).
gate: deterministic/check-design-quality.py
actions: create, audit, fix
---

# RULE — design-quality (Akuri-OMA Design)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: UI MUST not carry AI-generated design anti-patterns (overused fonts,
raw colors, purple gradients, nested cards, skipped headings, bounce easing, colored
glows); a deterministic detector reports them. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=design (renderer-agnostic; applies to any UI stack).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SINGLE_SOURCE_OF_TRUTH.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DETERMINISTIC_DETECTOR; DESIGN_PATTERN=TOKENS_ONLY.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: a UI artifact declares no raw visual values (literal colors, blanket
fonts), no anti-pattern structures (nested cards, skipped headings) and no dated
motion (bounce/elastic, overshoot); visual values resolve through design-system
tokens. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-design-quality.py`; `--action=audit`
fails on any finding. It consumes the Impeccable engine as an optional auxiliary
tool (`IMPECCABLE_CLI`) and never vendors it.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the scanned targets.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
