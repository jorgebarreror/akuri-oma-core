---
file: how-to-write-a-document.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: WRITE_DOCUMENT
summary: Specifies the GRAMMAR (VERBS, ARGUMENTS, CONDITIONALS, LOOPS) used to
  write any akuri-oma DOCUMENT, the TOOLS contract (DETERMINISTIC tools invoked
  by TOOL_ID via BARREL, each doing ONE thing in three flavors --action=create |
  audit | fix), and the CHAPTER structure (PURPOSE, CONTEXT, STEPS, EVALUATION).
  Use modes: INFORM, CONSTRUCT, AUDIT, FIX.
---

# WRITE_DOCUMENT

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: purpose = "To specify the unique GRAMMAR and DOCUMENT STRUCTURE for
writing any akuri-oma DOCUMENT, and the contract for the TOOLS (DETERMINISTIC
methods) that the STEPS invoke."

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX
  - USE_MODE=INFORM
    - READ frontmatter (SUMMARY)
    - IF summary is relevant THEN read CHAPTER of interest
    - ELSE skip document entirely
  - USE_MODE=CONSTRUCT
    - Follow CHAPTER 3 STEPS in order, invoking TOOLS and waiting for RESULTS
  - USE_MODE=AUDIT
    - Apply CHAPTER 4 evaluation against any artifact of any LEVEL
  - USE_MODE=FIX
    - Run the same TOOL with --action=fix to remediate an artifact that drifted
      from canonical content, then re-run --action=audit

WRITE INFO: any USE_MODE applies to artifacts of any LEVEL and any depth of detail.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: the technologies are:
  - TECH=YAML (frontmatter and BARREL)
  - TECH=PYTHON (DETERMINISTIC TOOLS)
  - TECH=MARKDOWN (DOCUMENT body)

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: the architecture patterns are:
  - ARCH_PATTERN=GRAMMAR_DRIVEN
  - ARCH_PATTERN=SINGLE_TOOL_THREE_FLAVORS
  - ARCH_PATTERN=BARREL_RESOLUTION

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: the design patterns are:
  - DESIGN_PATTERN=COMMAND (each VERB is a command)
  - DESIGN_PATTERN=REGISTRY (BARREL resolves TOOL_ID)
  - DESIGN_PATTERN=STRATEGY (--action selects the flavor: create | audit | fix)

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: the visual patterns are:
  - VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH (frontmatter is the only header)
  - VISUAL_PATTERN=NUMBERED_SECTIONS (two-digit, from 01)

WRITE INFO: every TECH and PATTERN above is documented in the PATTERN CATALOG
with cases of adoption inside real applications. See barrel `catalog`.

## CHAPTER 3: STEPS

### SECTION 01-WRITE-FRONTMATTER

WRITE INFO: read the DOC-TYPE CONTRACT from the registry `doc-types.json` (beside this
document). It fixes the base fields plus the EXTRA fields of the chosen `doc-type`.

WRITE INFO: write frontmatter with the base fields:
  - file = <document file name>
  - doc-type = <DOC_TYPE from the registry>
  - level = <LEVEL>
  - area = <AREA>
  - position = <POSITION>
  - title = <TITLE in SNAKE_CASE>
  - summary = <1..2 lines: what it is, when to use it, relevance>

WRITE INFO: then write the EXTRA fields declared for that doc-type in the registry:
  - RULE adds category, scope, gate, actions
  - RULESET adds technology, applies-to, rules
  - DIRECTIVE adds category, scope

INVOKE tools.check-document --path <document>

IF result != PASS THEN STOP_PIPELINE with REPORT=FAIL
ELSE CONTINUE

### SECTION 02-WRITE-CHAPTER-PURPOSE

WRITE INFO: write CHAPTER 1:
  - SECTION 01-PURPOSE = <one sentence: what this document does>
  - SECTION 02-USE-MODES = <INFORM | CONSTRUCT | AUDIT | FIX, and how>

### SECTION 03-WRITE-TOOLS-FOLDER

WRITE INFO: write a tools/ folder next to the document, one DETERMINISTIC tool
per concern. Each tool does ONE thing in three flavors selected by --action:
  - --action=create = write the artifact if absent (non-destructive)
  - --action=audit = verify the artifact exists and matches canonical content (no writes)
  - --action=fix = remediate the artifact to canonical content when missing or diverged

WRITE INFO: the EXIT contract is:
  - 0 = PASS (create/fix always pass; audit only if every artifact conforms)
  - 1 = FAIL (audit found missing/diverged artifact, or invalid entry condition)
  - 2 = invalid --action value

WRITE INFO: write the shared helpers in a lib/ file the tools import (idempotent
apply, argument parsing, exit handling) so every tool enforces the same contract.

### SECTION 04-WRITE-CHAPTER-CONTEXT

WRITE INFO: write CHAPTER 2:
  - SECTION 01-TECHNOLOGIES
  - SECTION 02-ARCHITECTURE-PATTERNS
  - SECTION 03-DESIGN-PATTERNS
  - SECTION 04-VISUAL-DESIGN-PATTERNS

LOOP over each PATTERN:
  WRITE INFO: reference = <PATTERN_ID in the CATALOG>
END

### SECTION 05-WRITE-CHAPTER-STEPS

LOOP over each STEP of the document:
  WRITE INFO: SECTION <NN>-<STEP_NAME>
  WRITE INFO: the STEP pseudocode lines
  LOOP over each pseudocode line:
    WRITE INFO: the line using GRAMMAR elements
  END
END

WRITE INFO: the GRAMMAR elements available are:
  - VERB(ARGUMENTS)
  - IF <condition> THEN <action> ELSE <action>
  - LOOP over <list> DO <action> END
  - INVOKE tools.<TOOL_ID> --<arg> <value>
  - INVOKE tools.<TOOL_ID> --action=<create|audit|fix> --<arg> <value>
  - WAIT for <result>
  - STOP_PIPELINE with REPORT=<VERDICT>

WRITE INFO: the document STEPS invoke its tools with --action=create to build, and
the EVALUATION closes by re-running the same tools with --action=audit; a drifted
artifact is remediated with --action=fix on the same tool.

### SECTION 06-WRITE-CHAPTER-EVALUATION

WRITE INFO: write CHAPTER 4:
  - SECTION 01-EVALUATION = <the deterministic checks that close the document>
  - SECTION 02-REPORT = <the REPORT format>

INVOKE tools.check-steps --path <document>

IF result != PASS THEN STOP_PIPELINE with REPORT=FAIL
ELSE CONTINUE

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

INVOKE tools.check-document --path <document>
IF result != PASS THEN VERDICT=FAIL
ELSE CONTINUE

INVOKE tools.check-steps --path <document>
IF result != PASS THEN VERDICT=FAIL
ELSE CONTINUE

INVOKE tools.check-corpus
IF result != PASS THEN VERDICT=FAIL
ELSE VERDICT=PASS

WRITE INFO: the document is CLOSED only if VERDICT=PASS.

### SECTION 02-REPORT

WRITE INFO: write report with format:
  - document = <path of the document>
  - use_mode = <USE_MODE>
  - verdict = <VERDICT>
  - result = <PASS | FAIL>
  - details = <for FAIL: the TOOL_ID and its output>

WRITE INFO: REPORT is produced by the last STEP executed, in USE_MODE=CONSTRUCT
(build report) or USE_MODE=AUDIT (audit report).
