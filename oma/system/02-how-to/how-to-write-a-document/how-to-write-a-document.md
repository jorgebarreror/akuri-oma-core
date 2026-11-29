---
file: how-to-write-a-document.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_WRITE_A_DOCUMENT
summary: The A1 document grammar in short form; the contract is the code beside this document.
---

# HOW_TO_WRITE_A_DOCUMENT

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the A1 grammar in short form; the contract is the code (`tools/check-frontmatter.py`, `check-steps.py`, `check-document.py`, `check-corpus.py`) plus the pseudocode engine's `check-syntax`.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: read in INFORM to recall the grammar; applied in CONSTRUCT to write a document and in AUDIT to test one.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH-NEUTRAL in form: YAML frontmatter, Markdown body, Python gates.

## CHAPTER 3: STEPS

### SECTION 01-THE-EIGHT-MUST-RULES

WRITE RULE: frontmatter is closed and carries the 7 fields (file, doc-type, level, area, position, title, summary). — MUST
WRITE RULE: chapters 1, 3 and 4 are present. — MUST
WRITE RULE: SECTION 01-PURPOSE, 02-USE-MODES and 01-TECHNOLOGIES are present. — MUST
WRITE RULE: at least one numbered SECTION (`01-`, `02-`, ...) exists. — MUST
WRITE RULE: every prose line inside a chapter is a WRITE statement. — MUST
WRITE RULE: the doc-type exists in `doc-types.json`. — MUST
WRITE RULE: no `<placeholders>` remain in the frontmatter. — MUST
WRITE RULE: run `check-corpus` before claiming done. — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: `python3 02-how-to/how-to-write-a-document/tools/check-corpus.py --root akuri-oma-system` exits 0 when the corpus conforms.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS when check-corpus exits 0; FAIL otherwise.
