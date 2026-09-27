---
file: propose.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: PROPOSE
summary: Your job: PROPOSE the construction of ONE artifact following this how-to. You are the
---

# Proposer — how-to-document-module

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Your job: PROPOSE the construction of ONE artifact following this how-to. You are the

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

WRITE INFO: Your job: PROPOSE the construction of ONE artifact following this how-to. You are the
PROBABILISTIC proposer; the co-located \`deterministic/check.py\` GUARANTEES after you.
Iterate until PASS (exit 0).

## what to propose (your output is the constructed artifact + its gate)
- The \`> File:\` header with the real repo-relative path of the artifact you build.
- Construct the artifact true to the how-to's steps (structure, naming, wiring).
- Respect the how-to's PRECONDITIONS: if a condition of entry does NOT hold, do NOT construct
  and report the missing precondition instead.
- Declare which governing rules apply (bundled).
- No placeholders, no speculative/extra code beyond the how-to's scope.

## preconditions you must honor
module is complete (architecture+engineering+functionality gated); error codes listed.

## gate you must satisfy
- \`deterministic/check.py <artifact>\` PASS (exit 0). The check verifies preconditions +
  the artifact's form against the how-to.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
