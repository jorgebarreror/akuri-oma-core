---
file: commits.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 1
title: RULESET_GIT_COMMITS
summary: >-
  The gates a commit message must satisfy. A named selection by reference, never a
  procedure.
technology: git
applies-to: commit
rules: [conventional-commit-message]
---

# RULESET — git commits

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the named selection of gates that a commit message must satisfy. It is
composed BY REFERENCE and never mixes technologies.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=git; APPLIES-TO=commit.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=RULESET_AS_SELECTION (gates by reference).

## CHAPTER 3: RULES

WRITE INFO: `conventional-commit-message` — the header is `type(scope): summary`,
the type belongs to the closed list, the summary is lowercase and bounded, and a
breaking change is declared with `!` or `BREAKING CHANGE:` in uppercase.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is satisfied when the gate returns PASS for the message.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
