---
file: how-to-create-test.md
doc-type: HOW_TO
level: L3
area: A2
position: 9
title: CREATE_TEST
summary: >-
  Constructs the application unit test of a module with one test per
  entity use case, mocking the ports, and the test runs green under the module
  test runner. Use modes: INFORM, CONSTRUCT, AUDIT.
entry:
  required: [module-dir, entity]
---

# CREATE_TEST


## CHAPTER 1: PURPOSE & USE MODES


### SECTION 01-PURPOSE

WRITE INFO: CONSTRUCTS `application/use-cases/__tests__/<entity>.use-case.spec.ts`
with one test per CRUD or lifecycle command, ports mocked, and a runner
command. The test suite must run green before the module is approved.

WRITE RULE: tests mock the ports only, never the domain; each command has at
least one happy-path test and one failure-path test.


### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: FIX runs the same tool with --action=fix to remediate an artifact that drifted from canonical content.

WRITE INFO: INFORM reads to understand the test construction. CONSTRUCT executes
CHAPTER 3 to build the test. AUDIT verifies a module or this document against
this how-to.


## CHAPTER 2: CONTEXT — TECH & PATTERNS


### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=TYPESCRIPT, TECH=JEST, TECH=NODE (ts-node), TECH=YAML (BARREL).


### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SINGLE_TOOL_THREE_FLAVORS, ARCH_PATTERN=BARREL_RESOLUTION.


### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMMAND (each VERB is a command), DESIGN_PATTERN=REGISTRY (BARREL resolves TOOL_ID).


### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH (frontmatter is the only header), VISUAL_PATTERN=NUMBERED_SECTIONS.


## CHAPTER 3: STEPS


### SECTION 01-PRECONDITIONS

WRITE INFO: the use cases exist and the test runner is installed.

IF module-dir is empty THEN STOP_PIPELINE with REPORT=FAIL
ELSE IF entity is empty THEN STOP_PIPELINE with REPORT=FAIL
ELSE CONTINUE

### SECTION 02-RUN-BUILDER

WRITE INFO: the same tool runs three flavors: --action=create (write if absent), --action=audit (verify, exit 0=PASS), --action=fix (remediate to canonical content).
INVOKE --tool=build-test --action=create --module-dir=<abs> --entity=<kebab>
WRITE INFO: WAIT for RESULT
IF RESULT != PASS THEN STOP_PIPELINE with REPORT=FAIL
ELSE CONTINUE

### SECTION 03-RUN-TEST-SUITE

INVOKE --tool=run-test-runner --path=<application/use-cases/__tests__/<entity>.use-case.spec.ts>
WRITE INFO: WAIT for RESULT
IF RESULT != PASS THEN STOP_PIPELINE with REPORT=FAIL
ELSE CONTINUE

### SECTION 04-VERIFY-ARTIFACT

INVOKE --tool=check-test-coverage --path=<application/use-cases/__tests__/<entity>.use-case.spec.ts>
WRITE INFO: WAIT for RESULT
IF RESULT != PASS THEN STOP_PIPELINE with REPORT=FAIL
ELSE CONTINUE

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
