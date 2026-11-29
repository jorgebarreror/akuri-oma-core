---
file: page-conformance-declared.md
doc-type: RULE
level: L3
area: A2
position: 5
title: PAGE_CONFORMANCE_DECLARED
summary: A page is audited the SAME WAY it was declared — the gate reads the @akuri-page
  block and checks the built structure (levels, sections, integrators, logic) against it.
category: structure
scope: Angular page orchestrators (`*.page.ts`) and the page directory.
gate: deterministic/check-page-conformance-declared.py
actions: create, audit, fix
---

# RULE — page-conformance-declared (Angular / Akuri-OMA structural norm)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a page MUST be audited against its own declaration (declare, don't infer). — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular. The norm is OMA-wide.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=DECLARATION_DRIVEN_AUDIT (the declaration selects the check).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DECLARED_EQUALS_BUILT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: the built structure matches the declared levels: `VL1` single file (no
sections/integrators), `VL2` sections, `VL3` integrators, `VL4` config-driven; `FL0` no
state, `FL1..FL4` a state service; and every declared section resolves. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-page-conformance-declared.py`. `--action=audit`
reads `@akuri-page` and fails on any mismatch between the declaration and the built page.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the page directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
