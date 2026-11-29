---
file: add-a-tool.md
doc-type: HOW-TO
level: A1
area: pseudocode-engine
position: 3
title: HOW_TO_ADD_A_TOOL
summary: Steps to implement a deterministic tool that satisfies the tool I/O
  contract, register it in a barrel, and invoke it from pseudocode.
---

# HOW TO ADD A TOOL

## CHAPTER 1: STEPS

### SECTION 01-IMPLEMENT

WRITE RULE: a tool reads ENTRY ARGUMENTS and prints finding lines
`PASS:|FAIL:|WARN:|INFO:` on stdout, then exits `0` when it ran.

WRITE INFO: a non-zero exit forces the tool verdict to FAIL; the engine does not
interpret domain logic.

### SECTION 02-REGISTER

WRITE RULE: register the tool in the barrel under the exact `TOOL_ID` the
pseudocode invokes. Path is relative to the barrel file.

### SECTION 03-INVOKE

WRITE EXAMPLE: `INVOKE --tool=check-example --root=${page-root}`

WRITE RULE: reference entry arguments with `${name}`; an undefined variable
fails the step with a clear message.

### SECTION 04-PROVE

WRITE RULE: add a test that runs the tool and asserts its verdict, so the
guarantee is itself guaranteed.

## CHAPTER 2: EVALUATION

INVOKE --tool=check-syntax --path=04-how-to/add-a-tool.md

IF result != PASS THEN STOP with REPORT=FAIL
ELSE CONTINUE
