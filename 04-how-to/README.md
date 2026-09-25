---
file: README.md
doc-type: HOW-TO-INDEX
level: A1
area: pseudocode-engine
position: 1
title: HOW_TO_INDEX
summary: Index of the recipes to adopt the engine — create a mechanism, add a
  tool, run and validate. Each recipe is deterministic and self-validating.
---

# HOW-TO INDEX

| Recipe | Use it when |
|---|---|
| `create-a-mechanism.md` | you want a new pseudocode pipeline for a project |
| `add-a-tool.md` | a RULE needs a deterministic guarantee |
| `run-and-validate.md` | you want to execute and audit a mechanism |

WRITE RULE: a recipe is complete only when its own pseudocode validates.

INVOKE --tool=check-syntax --path=04-how-to/README.md

IF result != PASS THEN STOP with REPORT=FAIL
ELSE CONTINUE
