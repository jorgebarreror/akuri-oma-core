---
file: README.md
doc-type: HOW-TO-INDEX
level: A1
area: adl-engine
position: 1
title: HOW_TO_INDEX
summary: Recipes to adopt the engine — write a sketch, check a page, build the
  Plan and hand it to a technology adapter.
---

# HOW-TO

## CHAPTER 1: RECIPES

### SECTION 01-WRITE-A-SKETCH

WRITE INFO: write a `LAYOUT` (the shell) and a `PAGE` (which `USES` it). Put
content in `SECTION`s; every `CONTENT`/`COMPONENT` carries `bind=` or `use=`.
Point `DATA | source=` at the data file. See `02-language/adl-language.md`.

### SECTION 02-CHECK

WRITE INFO: `node bin/adl.mjs check <file.adl…> [--data <file>]`. The checker
emits `PASS:/FAIL:/WARN:/INFO:` and exits non-zero on failure.

### SECTION 03-PLAN

WRITE INFO: `node bin/adl.mjs plan <page.adl> --layout <layout.adl> --data <file>`
prints the Design Plan. Write it with `--out <file>` and hand it to a technology
adapter (`plan-to-code`); the adapter never parses ADL.

### SECTION 04-ADD-A-TECHNOLOGY

WRITE INFO: a technology joins by adding an adapter that consumes the Plan; the
core imports none. A project may pass a wider vocabulary with `--vocab`, but the
base grammar is never redefined.
