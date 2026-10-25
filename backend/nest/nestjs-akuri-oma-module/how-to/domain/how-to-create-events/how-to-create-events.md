---
file: how-to-create-events.md
doc-type: HOW_TO
level: L3
area: A2
position: 5
title: CREATE_EVENTS
summary: >-
  Constructs the domain events of a module: one domain-event class per
  entity workflow transition, with the event name derived from entity and
  transition, and optional outbox emission from the entity. Use modes: INFORM,
  CONSTRUCT, AUDIT.
entry:
  required: [module-dir, entity]
---

# CREATE_EVENTS


## CHAPTER 1: PURPOSE & USE MODES


### SECTION 01-PURPOSE

WRITE INFO: CONSTRUCTS `domain/events/<entity>.<transition>.event.ts` for each
workflow transition and, when `--outbox` is given, wires the outbox emission.

WRITE RULE: event name derives from entity kebab-case and the transition; event
payloads are immutable records; an event is emitted only after a transition is
committed.


### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: FIX runs the same tool with --action=fix to remediate an artifact that drifted from canonical content.

WRITE INFO: INFORM reads to understand the events construction. CONSTRUCT
executes CHAPTER 3 to build the events. AUDIT verifies a module or this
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

WRITE INFO: the entity with its workflow transitions exists.

IF module-dir is empty THEN STOP_PIPELINE with REPORT=FAIL
ELSE IF entity is empty THEN STOP_PIPELINE with REPORT=FAIL
ELSE CONTINUE

### SECTION 02-RUN-BUILDER

WRITE INFO: the same tool runs three flavors: --action=create (write if absent), --action=audit (verify, exit 0=PASS), --action=fix (remediate to canonical content).
INVOKE --tool=build-events --action=create --module-dir=<abs> --entity=<kebab> --transitions=<from->to,...> [--outbox]
WRITE INFO: WAIT for RESULT
IF RESULT != PASS THEN STOP_PIPELINE with REPORT=FAIL
ELSE CONTINUE

### SECTION 03-VERIFY-ARTIFACT

INVOKE --tool=check-event-name-derivation --path=<domain/events/<entity>.<transition>.event.ts>
WRITE INFO: WAIT for RESULT
IF RESULT != PASS THEN STOP_PIPELINE with REPORT=FAIL
ELSE
  INVOKE --tool=check-event-immutability --path=<domain/events>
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
