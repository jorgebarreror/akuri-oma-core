---
file: README.md
doc-type: PHILOSOPHY
level: A1
area: pseudocode-engine
position: 1
title: ENGINE_PHILOSOPHY
summary: The four beliefs behind akuri-pseudocode — separation of probabilistic
  authoring from deterministic guarantee, one wide vocabulary, the barrel as the
  only door to tools, and self-validation. Explains why the engine is standalone.
---

# ENGINE PHILOSOPHY

## CHAPTER 1: PURPOSE

### SECTION 01-WHY-DETERMINISTIC

WRITE INFO: language models propose; they cannot guarantee. A production cycle
needs decisions that either pass or fail the same way every time.

WRITE RULE: every normative line (RULE) must be guaranteed by a deterministic
TOOL. The engine never trusts a proposal it cannot re-run.

WRITE INFO: this is the whole reason the pseudocode has a small fixed vocabulary:
a tiny grammar can be validated and executed mechanically, so the guarantee is
cheap and total.

### SECTION 02-THE-TWO-ROLES

WRITE INFO: PROPOSER is probabilistic (a model, a human, a script). It writes
lines: INFO, RULE, AGREEMENT, DEF, EXAMPLE.

WRITE INFO: TOOL is deterministic. It receives ENTRY ARGUMENTS and returns a
RESULT with a VERDICT.

WRITE RULE: the ENGINE separates the two roles. It executes; it does not invent.
Where a RULE exists, the engine invokes a tool; it never decides by itself.

### SECTION 03-ONE-WIDE-VOCABULARY

WRITE INFO: few words, each with one wide meaning, adapted by ARGUMENTS. WRITE
absorbs comment, note, definition and example through its TYPE argument.

WRITE RULE: a new word is added only when a wide meaning is truly missing; the
cost of a new word is a new validation branch in every consumer.

### SECTION 04-THE-BARREL-IS-THE-ONLY-DOOR

WRITE INFO: the engine does not know how to audit a page, run an endpoint or
build a renderer. It knows how to call a tool by id.

WRITE RULE: every side effect goes through the BARREL. `INVOKE --tool=<TOOL_ID>`
is the only verb that touches the world. Remove the barrel and the engine is pure.

### SECTION 05-SELF-VALIDATION

WRITE INFO: a document is valid only when the official tool says so, never when
its author says so.

WRITE RULE: this repository obeys its own rule: its pseudocode-bearing documents
are validated by `check-syntax` before release (`npm run check:self`).

### SECTION 06-STANDALONE-BY-CONSTRUCTION

WRITE RULE: the engine knows no path of any project. It receives `--root`,
`--vocab`, `--barrel` and `--entry` as arguments.

WRITE INFO: this is what makes it reusable: any project that declares a
vocabulary and a barrel can run the same engine unchanged.

## CHAPTER 2: EVALUATION

INVOKE --tool=check-syntax --path=01-philosophy/README.md

IF result != PASS THEN STOP with REPORT=FAIL
ELSE CONTINUE

WRITE INFO: philosophy closes only when it validates.
