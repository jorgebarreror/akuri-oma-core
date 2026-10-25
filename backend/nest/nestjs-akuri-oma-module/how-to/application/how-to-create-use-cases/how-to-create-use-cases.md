---
file: how-to-create-use-cases.md
doc-type: HOW_TO
level: L3
area: A2
position: 6
title: CREATE_USE_CASES
summary: >-
  Constructs the application use cases of a module: CRUD operations
  (find, create, update, delete, list) or the lifecycle command with a base
  abstract class and one command per workflow transition. Use modes: INFORM,
  CONSTRUCT, AUDIT.
entry:
  required: [module-dir, entity]
---

# CREATE_USE_CASES


## CHAPTER 1: PURPOSE & USE MODES


### SECTION 01-PURPOSE

WRITE INFO: CONSTRUCTS `application/use-cases/` artifacts. CRUD mode writes one
`<verb>-<entity>.use-case.ts` per operation and a barrel. Lifecycle mode writes
`<entity>.base-use-case.ts` plus one `<from>-to-<to>.use-case.ts` per
transition. Both modes write the matching service port call.

WRITE RULE: use cases depend only on ports and domain types; CRUD verbs are
exactly find/create/update/delete/list; lifecycle commands always call
`execute()` and delegate the transition to the base class.


### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: FIX runs the same tool with --action=fix to remediate an artifact that drifted from canonical content.

WRITE INFO: INFORM reads to understand the use cases construction. CONSTRUCT
executes CHAPTER 3 to build the use cases. AUDIT verifies a module or this
document against this how-to.


## CHAPTER 2: CONTEXT — TECH & PATTERNS


### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=TYPESCRIPT, TECH=NODE (ts-node), TECH=YAML (BARREL).


### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SINGLE_TOOL_THREE_FLAVORS, ARCH_PATTERN=BARREL_RESOLUTION.


### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMMAND (each VERB is a command), DESIGN_PATTERN=REGISTRY (BARREL resolves TOOL_ID).


### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH (frontmatter is the only header), VISUAL_PATTERN=NUMBERED_SECTIONS.


## CHAPTER 3: STEPS


### SECTION 01-PRECONDITIONS

WRITE INFO: the contracts (repository port) and the domain artifacts exist.

IF module-dir is empty THEN STOP_PIPELINE with REPORT=FAIL
ELSE IF entity is empty THEN STOP_PIPELINE with REPORT=FAIL
ELSE CONTINUE

### SECTION 02-RUN-BUILDER

WRITE INFO: the same tool runs three flavors: --action=create (write if absent), --action=audit (verify, exit 0=PASS), --action=fix (remediate to canonical content).
INVOKE --tool=build-use-case-crud --action=create --module-dir=<abs> --entity=<kebab> [--master]
WRITE INFO: WAIT for RESULT
IF RESULT != PASS THEN STOP_PIPELINE with REPORT=FAIL
ELSE CONTINUE
WRITE INFO: the same tool runs three flavors: --action=create (write if absent), --action=audit (verify, exit 0=PASS), --action=fix (remediate to canonical content).
INVOKE --tool=build-use-case-lifecycle --action=create --module-dir=<abs> --entity=<kebab> --transitions=<from->to,...>
WRITE INFO: WAIT for RESULT
IF RESULT != PASS THEN STOP_PIPELINE with REPORT=FAIL
ELSE CONTINUE

### SECTION 03-VERIFY-ARTIFACT

INVOKE --tool=check-use-case-barrel --path=<application/use-cases>
WRITE INFO: WAIT for RESULT
IF RESULT != PASS THEN STOP_PIPELINE with REPORT=FAIL
ELSE
  INVOKE --tool=check-execute-method --path=<application/use-cases>
WRITE INFO:   WAIT for RESULT
  IF RESULT != PASS THEN STOP_PIPELINE with REPORT=FAIL
  ELSE CONTINUE
END

## CHAPTER 4: EVALUATION & CLOSING


### SECTION 01-EVALUATION

INVOKE --tool=check-frontmatter --path=<this document>
IF RESULT != PASS THEN VERDICT=FAIL
ELSE
  INVOKE --tool=check-steps --path=<this document>
  IF RESULT != PASS THEN VERDICT=FAIL
  ELSE VERDICT=PASS
END
WRITE INFO: The document is CLOSED only if VERDICT=PASS.

### SECTION 02-REPORT

WRITE INFO: report with format:
WRITE INFO: TE document = <path of this how-to>
WRITE INFO: TE use_mode = <USE_MODE>
WRITE INFO: TE verdict = <VERDICT>
WRITE INFO: TE result = <PASS | FAIL>
WRITE INFO: TE details = <for FAIL: the TOOL_ID and its output>
