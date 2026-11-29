---
file: how-to-create-module.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: CREATE_CLASSIC_ANGULAR_MODULE
summary: >-
  Constructs a classic Angular feature folder: <entity>.routes.ts,
  <entity>.component.ts and <entity>.service.ts, with a standalone OnPush component
  and the service owning HTTP. Use modes: INFORM, CONSTRUCT, AUDIT, FIX.
entry:
  required: [module-dir, entity]
---

# CREATE_CLASSIC_ANGULAR_MODULE


## CHAPTER 1: PURPOSE & USE MODES


### SECTION 01-PURPOSE

WRITE INFO: CONSTRUCTS a classic Angular feature folder: one folder holding
`<entity>.routes.ts`, `<entity>.component.ts` and `<entity>.service.ts`.

WRITE RULE: the component is standalone and OnPush with an inline template; the
service owns HTTP; the folder MUST NOT contain `business/`, `sections/`,
`integrators/`, `*.page.ts`, `*.section.ts` or `*.integrator.ts`. The variant is
fixed by the pack; never merge this step with artifact construction.


### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: FIX runs the same tool with --action=fix to write the artifacts that are
missing. INFORM reads to understand the classic module construction. CONSTRUCT
executes CHAPTER 3 to build the module. AUDIT verifies an existing module or this
document against this how-to.


## CHAPTER 2: CONTEXT — TECH & PATTERNS


### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=TYPESCRIPT, TECH=ANGULAR, TECH=NODE (ts-node), TECH=YAML (BARREL).


### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CLASSIC_FEATURE_FOLDER (routes + component + service). See
../../README.md.


### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMMAND (each VERB is a command), DESIGN_PATTERN=REGISTRY
(the BARREL resolves the TOOL_ID), DESIGN_PATTERN=STRATEGY (--action selects the
flavor).


### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH (frontmatter is the only header),
VISUAL_PATTERN=NUMBERED_SECTIONS.


## CHAPTER 3: STEPS


### SECTION 01-PRECONDITIONS

WRITE INFO: the app root and the feature name are known.

IF module-dir is empty THEN STOP_PIPELINE with REPORT=FAIL
ELSE IF entity is empty THEN STOP_PIPELINE with REPORT=FAIL
ELSE CONTINUE

### SECTION 02-RUN-BUILDER

WRITE INFO: the same tool runs three flavors: --action=create (write only absent
files), --action=audit (verify existence, exit 0=PASS), --action=fix (write the
missing files).
INVOKE --tool=build-module --action=create --module-dir=<abs> --entity=<kebab>
WRITE INFO: WAIT for RESULT
IF RESULT != PASS THEN STOP_PIPELINE with REPORT=FAIL
ELSE CONTINUE

### SECTION 03-VERIFY-ARTIFACT

INVOKE --tool=classic-feature-layout --path=<app-root>
WRITE INFO: WAIT for RESULT
IF RESULT != PASS THEN STOP_PIPELINE with REPORT=FAIL
ELSE
  INVOKE --tool=classic-service-owns-http --path=<app-root>
WRITE INFO:   WAIT for RESULT
  IF RESULT != PASS THEN STOP_PIPELINE with REPORT=FAIL
  ELSE
    INVOKE --tool=no-oma-anatomy --path=<app-root>
WRITE INFO:     WAIT for RESULT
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
