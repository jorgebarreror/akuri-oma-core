---
file: how-to-create-module.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: CREATE_CLASSIC_NEXT_MODULE
summary: >-
  Constructs a classic Next.js App Router segment: page.tsx, layout.tsx,
  components/<Pascal>.tsx (client) and services/<kebab>.service.ts (server), with no
  OMA page anatomy. Use modes: INFORM, CONSTRUCT, AUDIT, FIX.
entry:
  required: [module-dir, entity]
---

# CREATE_CLASSIC_NEXT_MODULE


## CHAPTER 1: PURPOSE & USE MODES


### SECTION 01-PURPOSE

WRITE INFO: CONSTRUCTS a classic Next.js App Router segment: one route folder holding
`page.tsx`, `layout.tsx`, `components/<Pascal>.tsx` and
`services/<kebab>.service.ts`.

WRITE RULE: the page and layout are server components; the component declares
`"use client"`; data access lives in the service or the server component; the folder
MUST NOT contain `business/`, `<page>.data.ts`, `.contract.ts`, `.mock.ts` or the
`@akuri-page` marker. The variant is fixed by the pack.


### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: FIX runs the same tool with --action=fix to write the artifacts that are
missing. INFORM reads to understand the classic route construction. CONSTRUCT executes
CHAPTER 3 to build the route. AUDIT verifies an existing route or this document.


## CHAPTER 2: CONTEXT — TECH & PATTERNS


### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=TYPESCRIPT, TECH=NEXT (App Router), TECH=REACT, TECH=NODE (ts-node),
TECH=YAML (BARREL).


### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CLASSIC_APP_ROUTE (page + layout + component + service). See
../../README.md.


### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMMAND, DESIGN_PATTERN=REGISTRY (the BARREL resolves the
TOOL_ID), DESIGN_PATTERN=STRATEGY (--action selects the flavor).


### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH (frontmatter is the only header),
VISUAL_PATTERN=NUMBERED_SECTIONS.


## CHAPTER 3: STEPS


### SECTION 01-PRECONDITIONS

WRITE INFO: the app root and the route segment are known.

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

INVOKE --tool=classic-route-layout --path=<app-root>
WRITE INFO: WAIT for RESULT
IF RESULT != PASS THEN STOP_PIPELINE with REPORT=FAIL
ELSE
  INVOKE --tool=no-oma-anatomy --path=<app-root>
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
