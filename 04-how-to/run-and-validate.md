---
file: run-and-validate.md
doc-type: HOW-TO
level: A1
area: pseudocode-engine
position: 4
title: HOW_TO_RUN_AND_VALIDATE
summary: The four engine commands used to validate, parse, execute and expose a
  mechanism, with their exact arguments and their REPORT.
---

# HOW TO RUN AND VALIDATE

## CHAPTER 1: STEPS

### SECTION 01-VALIDATE

WRITE EXAMPLE: `oma check-syntax --vocab <vocab.yaml> --path <document.md>`

WRITE INFO: `check-syntax` prints PASS or FAIL; it exits `0` on PASS and `1` on
FAIL, like the official A1 tool.

### SECTION 02-PARSE

WRITE EXAMPLE: `oma parse <mechanism.pseudo> --vocab <vocab.yaml>`

WRITE INFO: `parse` prints the IR as JSON and executes nothing.

### SECTION 03-RUN

WRITE EXAMPLE: `oma run <mechanism.pseudo> --barrel <barrel.yaml> --vocab <vocab.yaml> --entry k=v`

WRITE INFO: `run` executes the IR, prints each step and closes with a REPORT; with
`--report <path>` it writes the snapshot JSON.

### SECTION 04-SERVE

WRITE EXAMPLE: `oma mcp`

WRITE INFO: `mcp` starts a stdio MCP server exposing the engine to any agent.

## CHAPTER 2: EVALUATION

INVOKE --tool=check-syntax --path=04-how-to/run-and-validate.md

IF result != PASS THEN STOP with REPORT=FAIL
ELSE CONTINUE
