---
file: cybersecurity-baseline.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 1
title: RULESET_CYBERSECURITY_BASELINE
summary: The named selection of gates that any repository must satisfy to be valid
  on the security baseline. Technology-agnostic; not a procedure.
technology: any
applies-to: repo
rules: [no-secrets-in-repo]
---

# RULESET — cybersecurity-baseline

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the named selection of security gates that any repository must satisfy to
be valid, regardless of technology. It is composed BY REFERENCE.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY-AGNOSTIC.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-SELECTION

### SECTION 01-RULES

WRITE INFO: this ruleset selects, by reference, the gates:
  - `no-secrets-in-repo` — no private key, service-account JSON or real-key `.env`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
