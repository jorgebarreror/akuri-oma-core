---
file: container-kind-declared.md
doc-type: RULE
level: L3
area: A2
position: 2
title: CONTAINER_KIND_DECLARED
summary: Every structural primitive declares its kind, its level in the canonical spine
  (display → page → area → row|block → section → subsection → content).
category: structure
scope: Angular page templates and integrators.
gate: deterministic/check-container-kind-declared.py
actions: create, audit, fix
---

# RULE — container-kind-declared (Angular / Akuri-OMA structural norm)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: every structural primitive MUST declare a canonical `kind`, with no exceptions. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular. The primitive is `ds-container`; the norm is OMA-wide.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=NESTED_CONTAINERS (canonical spine).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: every `ds-container` declares a `kind` from the canonical set; there are no
exceptions. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-container-kind-declared.py`. `--action=audit`
fails on any `ds-container` without a `kind` or with a non-canonical kind.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the page directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
