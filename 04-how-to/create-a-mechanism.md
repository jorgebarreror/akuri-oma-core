---
file: create-a-mechanism.md
doc-type: HOW-TO
level: A1
area: pseudocode-engine
position: 2
title: HOW_TO_CREATE_A_MECHANISM
summary: Steps to author a pseudocode mechanism, declare its entry arguments,
  its barrel and its tools, and validate it with check-syntax.
---

# HOW TO CREATE A MECHANISM

## CHAPTER 1: STEPS

### SECTION 01-DECLARE-THE-ENTRY

WRITE RULE: a mechanism declares its mandatory entry arguments; every value it
needs arrives by `--entry key=value`.

WRITE EXAMPLE: `oma run mech.pseudo --entry page-root=<path> --entry api-base=<url>`

### SECTION 02-WRITE-THE-PSEUDOCODE

WRITE RULE: write only lines composed with the official vocabulary.

WRITE RULE: an INVOKE names a `TOOL_ID` that exists in the barrel; a RULE is
guaranteed by the tool that the INVOKE calls.

### SECTION 03-DECLARE-THE-BARREL

WRITE RULE: map every invoked `TOOL_ID` to a `path` and a `runtime`; the engine
infers the runtime when it can.

### SECTION 04-VALIDATE

WRITE RULE: run `check-syntax` before executing; a mechanism that does not
validate is not a mechanism.

## CHAPTER 2: EVALUATION

INVOKE --tool=check-syntax --path=04-how-to/create-a-mechanism.md

IF result != PASS THEN STOP with REPORT=FAIL
ELSE CONTINUE
