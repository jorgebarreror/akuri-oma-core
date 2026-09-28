---
file: pseudocode-language.md
doc-type: LANGFORM
level: A1
area: pseudocode-engine
position: 2
title: PSEUDOCODE_LANGUAGE
summary: Defines the official, minimal vocabulary of the akuri-oma GRAMMAR.
  18 words in four families, each with one wide meaning, mutually exclusive,
  adapted to each use case through ARGUMENTS. Lists every official word with
  its FORM and MEANING, fixes the syntactic rules, and explains how to
  interpret the control structures (IF/ELSE, LOOP/END, STOP, CONTINUE).
---

# PSEUDOCODE LANGUAGE

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: This document is the single source of the akuri-oma pseudocode
language. It fixes the official words, their unique meaning, and the syntactic
rules that compose them.

WRITE INFO: The language is read or written in the STEPS (CHAPTER 3) of every
akuri-oma document. It is invoked by a PROPOSER (probabilistic) and guaranteed
by TOOLS (deterministic) called through the BARREL.

WRITE RULE: any phrase that is not composed with this vocabulary has no validity
inside an akuri-oma document.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: INFORM reads to understand. CONSTRUCT follows STEPS writing lines
with this vocabulary. AUDIT verifies each line against this document. FIX
rewrites a non-conforming line using the official words of this document.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=YAML, TECH=MARKDOWN. See catalog.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=MINIMAL_VOCABULARY, ARCH_PATTERN=BARREL_RESOLUTION.
See catalog.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=ARGUMENT_MODIFIER (few verbs, adapted by arguments).
See catalog.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH, VISUAL_PATTERN=SNAKE_CASE.
See catalog.

## CHAPTER 3: STEPS

### SECTION 01-WRITE-THE-VOCABULARY

WRITE INFO: the official words are four families. Each word has ONE meaning,
extensible by ARGUMENTS, mutually exclusive with every other word.

WRITE INFO: FAMILY A — VERBS of ACTION. The things the reader of the document
does: WRITE, INVOKE, READ.

WRITE INFO: FAMILY B — WRITE MODIFIERS. The TYPE of information that WRITE
produces: INFO, RULE, AGREEMENT, DEF, EXAMPLE. These are ARGUMENTS, not verbs.

WRITE INFO: FAMILY C — CONTROL. The words that steer the reading order and
close blocks: IF, ELSE, LOOP, STOP, CONTINUE (verbs) and END (flow token).

WRITE INFO: FAMILY D — MARKERS. The structural skeleton: CHAPTER, SECTION.

WRITE INFO: informed context that does not oblige anything is INFORMATION.
There is no need for a second word: INFO absorbs what other systems call
"comment" or "note". Meaningful informative text is INFO.

### SECTION 02-FIX-EACH-WORD

WRITE RULE: WRITE — produce a line of content of a given TYPE, or write a file.
  ARGUMENT| --as=<TYPE>
  ARGUMENT| --target=<path> (writes the content block to that path)
  ARGUMENT| --template=<path> (renders an external template file into the target)
  RANGE|     INFO | RULE | AGREEMENT | DEF | EXAMPLE
  OUTPUT|    one recorded line, or one written file.

WRITE RULE: the content block of a `WRITE --target` interpolates `${name}` at
execution time, both in the inline body and in its optional `--template` file.
Undefined variables fail the step. Inline and external templates are both valid;
no new vocabulary word is added.

WRITE RULE: INFO — informational content that enriches context. The system
does nothing else with it. It never obliges.
  ARGUMENT| --as=INFO

WRITE RULE: RULE — normative content. Obliges. Deterministic TOOLS guarantee it.
  ARGUMENT| --as=RULE

WRITE RULE: AGREEMENT — a closed decision. A point discussed, agreed, noted.
  ARGUMENT| --as=AGREEMENT

WRITE RULE: DEF — definiton of a vocabulary word or term.
  ARGUMENT| --as=DEF

WRITE RULE: EXAMPLE — a concrete case of adoption inside a real application.
  ARGUMENT| --as=EXAMPLE

WRITE RULE: INVOKE — call a deterministic TOOL through the BARREL, or apply a
RULE through its GATE, pass ARGUMENTS, wait for the RESULT before continuing.
  ARGUMENT| --tool=<TOOL_ID>
  ARGUMENT| --rule=<RULE_ID> (applies a RULE by invoking its GATE via the BARREL)
  ARGUMENT| --<arg>=<value> (passed to the tool)

WRITE RULE: an INVOKE targets exactly one of `--tool=<TOOL_ID>` or
`--rule=<RULE_ID>`. A RULE resolves to its declared GATE tool (e.g.
`--action=create|audit|fix`); a rule with no GATE fails the step.

WRITE RULE: READ — select and read a SECTION or the FRONTMATTER (SUMMARY).
  ARGUMENT| --target=<path or SECTION id>

WRITE RULE: IF / ELSE — conditionally follow one of two branches.
WRITE RULE: LOOP — repeat the inner lines over a list.
  ARGUMENT| over <list>

WRITE RULE: STOP — end the pipeline immediately.
  ARGUMENT| with REPORT=<VERDICT>

WRITE RULE: CONTINUE — proceed to the next line after a RESULT is PASS.
WRITE RULE: CHAPTER — highest structural block, purpose fixed by the agreement.
WRITE RULE: SECTION — numbered block inside a CHAPTER. Two digits from 01.

### SECTION 03-FIX-THE-SYNTAX

WRITE RULE: a line has the form: VERB[ ARGUMENT| ...].
WRITE RULE: an ARGUMENT is introduced by "|" and follows the form key=value.
WRITE RULE: markers CHAPTER/SECTION open a block; every inner line keeps the
TYPE required by the marker.
WRITE RULE: validity of a line is decided mechanically by a deterministic TOOL
(check-syntax), not by the author.
WRITE RULE: every vocabulary word is UPPERCASE + snake_case and lives in the
DICTIONARY with one exclusive meaning.

### SECTION 04-OFFICIAL-WORDS-LIST

WRITE RULE: the official vocabulary has 18 words in four families. Every word
is UPPERCASE + snake_case, has ONE exclusive meaning, and is loaded by
check-syntax from vocab.base.yaml. No other word is valid.

WRITE INFO: FAMILY A — VERBS (10): WRITE INVOKE READ IF ELSE LOOP STOP CONTINUE
WRITE INFO: FAMILY B — WRITE MODIFIERS (5): INFO RULE AGREEMENT DEF EXAMPLE
WRITE INFO: FAMILY C — FLOW TOKEN (1): END
WRITE INFO: FAMILY D — MARKERS (2): CHAPTER SECTION

WRITE RULE: the complete official list, with FORM and MEANING:

| FAMILY | WORD | FORM | MEANING |
|---|---|---|---|
| A-VERB | WRITE | WRITE <TYPE>: <content> \| WRITE --target=<path> [--template=<path>] | produce a line of content of a given TYPE, or write a file |
| A-VERB | INVOKE | INVOKE --tool=<TOOL_ID> \| --rule=<RULE_ID> --<arg>=<value> | call a TOOL, or apply a RULE through its GATE, via the BARREL and wait for its RESULT |
| A-VERB | READ | READ --target=<path or SECTION id> | select and read a SECTION or the FRONTMATTER SUMMARY |
| A-VERB | IF | IF <condition> THEN <action> | open a conditional branch |
| A-VERB | ELSE | ELSE <action> | the alternative branch of an IF |
| A-VERB | LOOP | LOOP over <list> | repeat the inner lines once per element of the list |
| A-VERB | STOP | STOP with REPORT=<VERDICT> | end the pipeline immediately |
| A-VERB | CONTINUE | CONTINUE | proceed to the next line after a RESULT is PASS |
| B-TYPE | INFO | WRITE INFO: <content> | informational content; the system does nothing else with it |
| B-TYPE | RULE | WRITE RULE: <content> | normative content; obliges, TOOLS guarantee it |
| B-TYPE | AGREEMENT | WRITE AGREEMENT: <content> | a closed, agreed decision |
| B-TYPE | DEF | WRITE DEF: <content> | definition of a vocabulary word or term |
| B-TYPE | EXAMPLE | WRITE EXAMPLE: <content> | a concrete case of adoption in a real application |
| C-FLOW | END | END | close the nearest open block (LOOP or IF/ELSE) |
| D-MARKER | CHAPTER | ## CHAPTER <N>: <TITLE> | highest structural block |
| D-MARKER | SECTION | ### SECTION <NN>-<NAME> | numbered block inside a CHAPTER, two digits from 01 |

### SECTION 05-SYNTAX-SUMMARY

WRITE RULE: a line has the form: VERB[ ARGUMENT| ...]. An ARGUMENT is introduced by "|" and follows the form key=value.
WRITE RULE: the MARKERS (CHAPTER/SECTION) open a block; every inner line keeps the TYPE required by the marker.
WRITE RULE: the VERB opens the line; the rest of the line is the ARGUMENT list. Each ARGUMENT is separated by "|". Example:
WRITE EXAMPLE: the conditional line "IF <condition> THEN <action>" opens a branch, and the ELSE line opens its alternative.
WRITE RULE: control structures are read top-down, one line at a time. They never depend on indentation: blocks are closed by END, not by whitespace.
WRITE RULE: interpret the conditional "IF <condition> THEN <action>" as: evaluate the condition; when it holds, do the action; when it does not, skip to the next line. The ELSE branch is optional; ELSE must follow the matching IF.
WRITE RULE: interpret "LOOP over <list>" as: repeat the inner lines once per element of the list. The inner lines are the lines between the LOOP line and its matching END line. The LOOP line must be written "LOOP over <list>".
WRITE RULE: interpret "END" as: close the nearest open block. Every LOOP line and every IF/ELSE pair opens a block; one END line closes it. Blocks nest; the closing END line matches the most recent unclosed opener.
WRITE RULE: interpret "STOP with REPORT=<VERDICT>" as: end the pipeline immediately, emitting the REPORT. The STOP line aborts any open block; lines after the STOP line are not read.
WRITE RULE: interpret "CONTINUE" as: proceed to the next line. It is the affirmative tail of a conditional on a RESULT: after a PASS the reading continues.
WRITE RULE: interpret "WRITE <TYPE>:" as: open a content block of that TYPE. The content lines that follow are CONTINUATION of the same WRITE until the next VERB or FLOW token. Every WRITE must carry a TYPE from FAMILY B.
WRITE RULE: interpret "INVOKE" as: call the TOOL through the BARREL, pass the ARGUMENTS, and WAIT for its RESULT before continuing. The RESULT is then tested by a conditional IF line.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

INVOKE --tool=check-syntax --path=<this document>

IF result != PASS THEN STOP with REPORT=FAIL
ELSE CONTINUE

WRITE RULE: this document closes only when its own vocabulary validates itself.

### SECTION 02-REPORT

WRITE INFO: REPORT format is fixed by the how-to report agreement:

WRITE INFO:   VERDICT: PASS | FAIL
WRITE INFO:   RESULT:  <PASS | FAIL>
WRITE INFO:   DETAILS: <TOOL_ID and its output>
