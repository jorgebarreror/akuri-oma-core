---
file: 00-agreements.md
doc-type: AGREEMENTS
level: L1
area: A1
position: 9
title: AKURI_OMA_PROPOSAL_AGREEMENTS
summary: Registers the agreed decisions of the structural proposal for akuri-oma.
  One TOPIC at a time. Each point is discussed, agreed, noted, then closed before
  moving to the next. Nothing in akuri-oma-system/ is modified.
---

# AGREEMENTS — akuri-oma structural proposal

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this document registers the closed decisions of the structural proposal.
Method: one TOPIC at a time — discuss, agree, note, close, move on.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: Read in USE_MODE=INFORM to know the closed decisions; applied in
USE_MODE=AUDIT to detect a decision that contradicts a closed agreement.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH-NEUTRAL (L1). No technology is owned at this level.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CLOSED_DECISION_LOG (one topic per agreement, closed in order).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=ONE_TOPIC_AT_A_TIME.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-AGREEMENT-01-FRONTMATTER

WRITE AGREEMENT: every akuri-oma methodology file MUST start with a FRONTMATTER.
  - Format: YAML for `.md` files. For files in other technologies (`.py`, `.ts`,
    any language), the equivalent FRONTMATTER is written as a comment block.
  - Purpose: two functions.
    1. CLASSIFY the file (what it is: DOC_TYPE, LEVEL, AREA, POSITION...).
    2. SUMMARY: a short resume so the reader knows what the document is about and
       whether it is relevant to their interest — WITHOUT reading the full text.
  - Fields: `file`, `doc-type`, `level`, `area`, `position`, `title`, `summary`.

### SECTION 02-AGREEMENT-02-VOCABULARY-CONVENTION

WRITE AGREEMENT: all special words used in akuri-oma MUST be written in UPPERCASE +
snake_case (e.g. `PROPOSER`, `CHECKER`, `GATE`, `FORM_GATE`, `PROPOSAL`).
  - Each word has ONE meaning, mutually exclusive with all others.
  - The meanings are fixed in a DICTIONARY.
  - This enables a concrete, unambiguous vocabulary.

### SECTION 03-AGREEMENT-03-DOCUMENT-GRAMMAR

WRITE AGREEMENT: an akuri-oma document is written with a specific GRAMMAR, not plain text.
  - The GRAMMAR is composed of: VERBS, ARGUMENTS, CONDITIONALS, LOOPS and other
    elements of a language designed to represent the steps to follow in a
    PROBABILISTIC way.
  - Each document folder contains a `tools/` folder with the DETERMINISTIC methods
    invoked by the PROBABILISTIC instructions.

### SECTION 04-AGREEMENT-04-TOOLS-CONTRACT

WRITE AGREEMENT: `tools/` contains DETERMINISTIC methods invocable from the OS terminal.
  - Contract: ENTRY ARGUMENTS in, RESULT out.
  - A STEP invokes a TOOL passing its ARGUMENTS, WAITS for the RESULT, and
    continues based on it.
  - Example: a STEP that says "create a folder" INVOKES the deterministic method
    with the arguments and expects the result to continue.

### SECTION 05-AGREEMENT-05-BARRELS

WRITE AGREEMENT: use BARRELS properly. The system must NOT depend on searching or
constantly updating references.
  - Every TOOL is invoked by TOOL_ID (stable name), never by literal path.
  - The BARREL maps `TOOL_ID -> actual location`, in a single place.
  - If a shared TOOL moves, ONE file is updated (the BARREL), not every document.
  - A new TOOL is REGISTERED in the BARREL and becomes invocable immediately.

### SECTION 06-AGREEMENT-06-SELF-SUFFICIENCY

WRITE AGREEMENT: by definition the system must be self-sufficient: everything it
needs is at hand.
  - No searches, no walking the tree, no memory dependency, no manual reference
    updates.
  - Quality test of any document: "can I execute/understand this with ONLY what
    this document and its BARREL give me at hand?" If no, the document is
    incomplete BY DESIGN.

### SECTION 07-AGREEMENT-07-DOCUMENT-STRUCTURE

WRITE AGREEMENT: the document is divided into CHAPTERS; inside each CHAPTER, numbered
SECTIONS.
  - Term: CHAPTER (es: capítulo). Hierarchy: CHAPTER > SECTION.
  - CHAPTER 1: PURPOSE & USE MODES
    - SECTION 01-PURPOSE: description of the purpose.
    - SECTION 02-USE-MODES: the possible modes of using the document within the
      methodology: INFORMAR (read/understand), CONSTRUIR (propose/create), AUDITAR
      (verify/guarantee) — for artifacts of any LEVEL, with any level of detail.
  - CHAPTER 2: CONTEXT — TECH & PATTERNS
    - SECTION 01-TECHNOLOGIES, 02-ARCHITECTURE-PATTERNS, 03-DESIGN-PATTERNS
      (software), 04-VISUAL-DESIGN-PATTERNS.
    - Each TECH/PATTERN is documented somewhere as reference, with HOW it was
      adopted in specific cases inside the application.
  - CHAPTER 3: STEPS
    - SECTIONS numbered with two digits from 01-<SECTION>, 02-<SECTION>, ...
    - Each SECTION = one STEP + its pseudocode lines related to that step.
  - CHAPTER 4: EVALUATION & CLOSING
    - Evaluation and closing mechanisms, including the form of REPORTING the
      result of applying the document.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the log is consistent when each agreement is marked closed, no later
decision contradicts an earlier one, and every agreement is a single topic.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS when every agreement is closed and non-contradictory;
FAIL otherwise, naming the open or contradicting agreement.
