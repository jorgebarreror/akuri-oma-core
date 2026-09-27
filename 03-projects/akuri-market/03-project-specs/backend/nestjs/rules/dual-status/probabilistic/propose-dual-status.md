---
file: propose-dual-status.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE_DUAL_STATUS
summary: Your job: PROPOSE the normative statement for the "dual-status" invariant. You are the PROBABILISTIC
category: probabilistic
scope: the probabilistic specification
---

# Proposer — Rule "dual-status"

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Your job: PROPOSE the normative statement for the "dual-status" invariant. You are the PROBABILISTIC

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

WRITE INFO: Your job: PROPOSE the normative statement for the "dual-status" invariant. You are the PROBABILISTIC
proposer; the co-located `deterministic/check-dual-status.py` GUARANTEES after you. Iterate until PASS (exit 0).

## what to propose
- The `> File:` header with the real repo-relative path.
- A single `MUST` normative statement (invariant, no exception).
- recordStatus and workflowStatus are two orthogonal axes, never one status; bare 'status' forbidden as public name.
- Declare its gate: structure-checker + test.
- One file, one topic. No placeholders, no MAY/ONLY-FOR.

## gate you must satisfy
- `deterministic/check-dual-status.py <rules/dual-status/dual-status.md>` PASS (exit 0).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
