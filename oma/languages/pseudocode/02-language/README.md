---
file: README.md
doc-type: LANGFORM-REFERENCE
level: A1
area: pseudocode-engine
position: 1
title: LANGUAGE_REFERENCE_AND_VOCABULARY
summary: This repository owns the akuri-oma pseudocode language — the grammar
  (pseudocode-language.md) and the vocabulary (vocab.base.yaml). A1 and every
  other consumer load them; this document fixes the engine-level agreements
  (the condition dialect and interpolation).
---

# LANGUAGE REFERENCE & VOCABULARY

## CHAPTER 1: SOURCE OF TRUTH

### SECTION 01-NORMATIVE-SPEC

WRITE INFO: this repository owns the normative language — words, families and
line form — in `02-language/pseudocode-language.md` and its `vocab.base.yaml`.

WRITE RULE: the engine is the SINGLE SOURCE of the language. akuri-oma-system
(A1) and every other consumer INVOKE the engine; they do not restate the
grammar, nor keep a copy of the vocabulary, nor ship their own checker.

WRITE RULE: the engine loads the vocabulary from `--vocab <file>`, defaulting to
the owned `02-language/vocab.base.yaml`. A consumer may pass a wider vocabulary,
but it never redefines the base.

## CHAPTER 2: ENGINE-LEVEL AGREEMENTS

### SECTION 01-CONDITIONS

WRITE INFO: the language fixes `IF <condition> THEN <action>` but leaves the
condition expression open. The engine adopts one small dialect; see
`03-contracts/conditions.md`.

WRITE RULE: a condition compares `RESULT`, a variable, a number or a quoted
string with `==` or `!=`, or asserts `EXISTS <token>`.

### SECTION 02-ARGUMENTS-INTERPOLATION

WRITE RULE: inside `INVOKE`, an argument value may reference a variable with
`${name}`. Undefined variables fail the step with a clear message.

WRITE RULE: the content of a `WRITE --target` and its optional `--template` file
interpolate `${name}` the same way; the template may be inline or an external file.

WRITE INFO: an INVOKE targets a TOOL (`--tool=<TOOL_ID>`) or applies a RULE
(`--rule=<RULE_ID>`), which resolves to the rule's declared GATE tool via the barrel.

## CHAPTER 3: EVALUATION

INVOKE --tool=check-syntax --path=02-language/README.md

IF result != PASS THEN STOP with REPORT=FAIL
ELSE CONTINUE

WRITE INFO: this document closes only when it validates.
