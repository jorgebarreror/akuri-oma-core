---
file: propose-canonical-files.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE_CANONICAL_FILES
summary: Your job: when adding/declaring the canonical-files rule for a technology, PROPOSE the normative
category: probabilistic
scope: the probabilistic specification
---

# Proposer — Rule "canonical-files"

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Your job: when adding/declaring the canonical-files rule for a technology, PROPOSE the normative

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

WRITE INFO: Your job: when adding/declaring the canonical-files rule for a technology, PROPOSE the normative
statement and its whitelist. You are the PROBABILISTIC proposer; the co-located
`deterministic/check-canonical-files.py` GUARANTEES after you. Iterate until it PASSes (exit 0).

## what to propose
- The `> File:` header with the real repo-relative path.
- A `MUST` normative statement: the paths owned by the tech/library are NEVER a violation and are
  ignored in architecture audits.
- The whitelist: list the real technology-native and library-owned paths of the backend
  (package.json, pnpm-lock.yaml, nest-cli.json, tsconfig*.json, eslint/prettier, dist/, node_modules/,
  generated SDK clients).
- One file, one topic. No placeholders.

## gate you must satisfy (run it before finishing)
- `deterministic/check-canonical-files.py <rules/canonical-files.md>` PASS (exit 0).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
