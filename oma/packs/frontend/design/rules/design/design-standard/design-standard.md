---
file: design-standard.md
doc-type: RULE
level: L3
area: A2
position: 1
title: DESIGN_STANDARD
summary: >-
  UI must be expressed in STANDARD terms: the canonical/--ds-* token vocabulary
  and the design system's utilities — never the raw Tailwind palette. Literal colors
  live only in the single source of truth.
category: design
scope: Any UI artifact in any technology; it does NOT own the design language (akuri-adl) nor the design system (the project DS).
gate: deterministic/check-design-standard.py
actions: create, audit, fix
---

# RULE — design-standard (Akuri-OMA Design)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: UI MUST be expressed in standard terms — the canonical contract
(`--bg/--surface/--fg/--accent/…`) or the full `--ds-*` vocabulary and the design
system's utilities — never the raw Tailwind palette (`bg-slate-800`, `text-indigo-600`,
`border-emerald-200`, …); literal colors live ONLY in the single source of truth. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=design (renderer-agnostic; applies to any UI stack).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SINGLE_SOURCE_OF_TRUTH.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=TOKENS_ONLY; DESIGN_PATTERN=STANDARD_VOCABULARY.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: no raw Tailwind palette utility appears in markup, templates or styles,
and no literal color appears outside the declared source file(s) (`colorSourceFiles`,
default `colors.css`). — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-design-standard.py`; it delegates to the
shared design-quality detector and fails on any `tailwind-palette` finding.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the scanned targets.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
