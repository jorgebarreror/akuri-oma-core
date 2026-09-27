---
file: README.md
doc-type: LANGFORM-REFERENCE
level: A1
area: pseudocode-engine
position: 1
title: LANGUAGE_REFERENCE_AND_VOCABULARY
summary: How this engine loads and uses the akuri-oma vocabulary. Points at the
  normative spec in A1 and ships a standalone vocab.base.yaml. Fixes the four
  families, the line form, and the engine-level condition dialect.
---

# LANGUAGE REFERENCE & VOCABULARY

## CHAPTER 1: SOURCE OF TRUTH

### SECTION 01-NORMATIVE-SPEC

WRITE INFO: the normative language is
`akuri-oma-system/05-pseudocode/pseudocode-language.md`. This repository does not
re-define it.

WRITE RULE: the engine loads the vocabulary from `--vocab <file>`; the bundled
`02-language/vocab.base.yaml` is a convenience copy for standalone use.

### SECTION 02-VOCABULARY-FAMILIES

WRITE INFO: FAMILY A — VERBS (10): WRITE INVOKE READ IF ELSE LOOP STOP CONTINUE.

WRITE INFO: FAMILY B — TYPES (5): INFO RULE AGREEMENT DEF EXAMPLE.

WRITE INFO: FAMILY C — FLOW TOKEN (1): END.

WRITE INFO: FAMILY D — MARKERS (2): CHAPTER SECTION.

### SECTION 03-LINE-FORM

WRITE RULE: a line has the form `VERB[ ARGUMENT| ...]`. An ARGUMENT starts with
`|` and follows `key=value`.

WRITE RULE: `WRITE <TYPE>: <content>` opens a content block; following lines are
continuation until the next VERB or FLOW token.

WRITE INFO: `CHAPTER` and `SECTION` open structural blocks; numbered SECTION uses
two digits from 01.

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
