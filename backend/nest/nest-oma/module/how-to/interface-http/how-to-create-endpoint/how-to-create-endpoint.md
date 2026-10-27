---
file: how-to-create-endpoint.md
doc-type: HOW_TO
level: L3
area: A2
position: 10
title: CREATE_ENDPOINT
summary: >-
  Constructs the HTTP endpoint of a module: a controller with one method
  per CRUD verb and the request/response DTOs. One controller per entity,
  routes derived from the module name. Use modes: INFORM, CONSTRUCT, AUDIT.
entry:
  required: [module-dir, entity]
---

# CREATE_ENDPOINT


## CHAPTER 1: PURPOSE & USE MODES


### SECTION 01-PURPOSE

WRITE INFO: CONSTRUCTS `interface-http/controllers/<entity>.controller.ts` and
the DTOs `interface-http/dtos/*.dto.ts`. The controller maps HTTP verbs to the
service methods and decorates bodies with `@Body()`.

WRITE RULE: controllers hold no business logic; one method per CRUD verb with
the matching HTTP verb and DTO; request and response DTOs are validated by the
controller contract.


### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: FIX runs the same tool with --action=fix to remediate an artifact that drifted from canonical content.

WRITE INFO: INFORM reads to understand the endpoint construction. CONSTRUCT
executes CHAPTER 3 to build the endpoint. AUDIT verifies a module or this
document against this how-to.


## CHAPTER 2: CONTEXT — TECH & PATTERNS


### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=TYPESCRIPT, TECH=NESTJS, TECH=NODE (ts-node), TECH=YAML (BARREL).


### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SINGLE_TOOL_THREE_FLAVORS, ARCH_PATTERN=BARREL_RESOLUTION.


### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMMAND (each VERB is a command), DESIGN_PATTERN=REGISTRY (BARREL resolves TOOL_ID).


### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH (frontmatter is the only header), VISUAL_PATTERN=NUMBERED_SECTIONS.


## CHAPTER 3: STEPS


### SECTION 01-PRECONDITIONS

WRITE INFO: the service exists.

IF module-dir is empty THEN STOP_PIPELINE with REPORT=FAIL
ELSE IF entity is empty THEN STOP_PIPELINE with REPORT=FAIL
ELSE CONTINUE

### SECTION 02-RUN-BUILDER

WRITE INFO: the same tool runs three flavors: --action=create (write if absent), --action=audit (verify, exit 0=PASS), --action=fix (remediate to canonical content).
INVOKE --tool=build-endpoint --action=create --module-dir=<abs> --entity=<kebab>
WRITE INFO: WAIT for RESULT
IF RESULT != PASS THEN STOP_PIPELINE with REPORT=FAIL
ELSE CONTINUE

### SECTION 03-VERIFY-ARTIFACT

INVOKE --tool=check-controller-no-logic --path=<interface-http/controllers/<entity>.controller.ts>
WRITE INFO: WAIT for RESULT
IF RESULT != PASS THEN STOP_PIPELINE with REPORT=FAIL
ELSE
  INVOKE --tool=check-body-decorator --path=<interface-http/controllers/<entity>.controller.ts>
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
