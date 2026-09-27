---
file: README.md
doc-type: LANGFORM-REFERENCE
level: A1
area: pseudocode-engine
position: 1
title: LANGUAGE_REFERENCE_AND_VOCABULARY
summary: How this engine loads and uses the akuri-oma vocabulary. The grammar and
  the families are normative in A1; this document does NOT restate them. It fixes
  only the engine-level agreements (the condition dialect and interpolation).
---

# LANGUAGE REFERENCE & VOCABULARY

## CHAPTER 1: SOURCE OF TRUTH

### SECTION 01-NORMATIVE-SPEC

WRITE INFO: the normative language — words, families and line form — is
`akuri-oma-system/05-pseudocode/pseudocode-language.md` and its `vocab.base.yaml`.
This repository does NOT restate it; it implements it.

WRITE RULE: the engine loads the vocabulary from `--vocab <file>`; the bundled
`02-language/vocab.base.yaml` is a PINNED snapshot of A1 for standalone use,
sync-proven by `tests/a1-conformance.test.mjs`.

## CHAPTER 2: ENGINE-LEVEL AGREEMENTS

### SECTION 01-CONDITIONS

WRITE INFO: A1 fixes `IF <condition> THEN <action>` but leaves the condition
expression open. The engine adopts one small dialect; see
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
