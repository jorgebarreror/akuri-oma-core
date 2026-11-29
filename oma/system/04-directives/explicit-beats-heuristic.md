---
file: explicit-beats-heuristic.md
doc-type: DIRECTIVE
level: L1
area: A1
position: 2
title: DIRECTIVE_EXPLICIT_BEATS_HEURISTIC
summary: Declare, don't infer. What a thing IS is declared on the artifact it classifies;
  where a thing CAN be declared (kind, level, classification, normative attribute) it is
  declared, never inferred from context, naming or structure. Heuristics propose; only
  the declaration authorizes.
category: transversal
scope: every semantic classification or normative attribute that a deterministic gate enforces.
---

# Directive — Explicit Declaration Beats Heuristics

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this directive states "declare, don't infer": what a thing IS is declared on
the artifact it classifies; where a thing CAN be declared (its kind, level,
classification or normative attribute) it is declared, never inferred. Heuristics
propose, only the declaration authorizes. It sits at the same L1 level as the proximity
rule (`../01-principles/03-rules.md` SECTION 02).

WRITE INFO: this is a DIRECTIVE (conceptual): its enforcement — the RULE with its
gate (create/audit/fix) — is implemented in A2, where the directive is applied.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: Read in USE_MODE=INFORM to know the declaration requirement; applied in
USE_MODE=AUDIT to detect a classification inferred instead of declared.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: CATEGORY=transversal; SCOPE=every semantic classification or normative
attribute that a deterministic gate enforces.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=DECLARED_CLASSIFICATION (the artifact carries the truth).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=EXPLICIT_OVER_INFERRED.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-THE-DIRECTIVE

WRITE RULE: where a thing CAN be declared (its kind, level, classification or normative
attribute), it MUST be declared on the artifact; inference from context, naming or
structure is never the authority. — MUST

WRITE RULE: a classification that a deterministic gate enforces MUST be declared
explicitly on the artifact it classifies (e.g. an `@akuri-class` marker on a schema
type). — MUST

WRITE RULE: a gate MUST NOT treat context, naming, or structural inference as the
source of truth for such a classification; heuristics may only suggest, never
authorize. — MUST NOT

WRITE RULE: an artifact that requires a declaration and lacks it MUST fail the gate as
undeclared — never silently classified. — MUST

WRITE RULE: a proposer MAY use heuristics to suggest a classification, but the
declaration MUST be written into the artifact before the gate passes. — MAY

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the directive holds when every enforced classification is declared on the
artifact and no gate authorizes by inference.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS when every enforced classification is declared;
FAIL otherwise, naming the undeclared artifact.
