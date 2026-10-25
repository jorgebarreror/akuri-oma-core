---
file: how-to-report-audit.md
doc-type: HOW_TO
level: L3
area: A2
position: 14
title: REPORT_AUDIT
summary: >-
  Produces the audit report of a module run: a dated snapshot folder
  docs/audits/audit-<YYYYMMDD-HHMMSS>/ with the audit.summary.md summary.
  It is the STEP 09 of the orchestrator and runs ALWAYS, even when the gate
  FAILs. Use modes: INFORM, CONSTRUCT, AUDIT, FIX.
entry:
  required: [module-root, snapshot-name, results]
---

# REPORT_AUDIT


## CHAPTER 1: PURPOSE & USE MODES


### SECTION 01-PURPOSE

WRITE INFO: Produces the immutable audit report of one run: a dated snapshot
folder `docs/audits/audit-<YYYYMMDD-HHMMSS>/` containing
`audit.summary.md`. The summary reflects every audited CHAPTER and SECTION
with its PASS/FAIL result, the FIXES applied in this run (if any) and the
recommended points for the NEXT audit.

WRITE RULE: only the last 3 snapshots are kept; older ones are deleted
(prune), never archived. The snapshot is evidence of what was audited and
what was fixed — it is not a remediation ledger.


### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: FIX runs the same tool with --action=fix to remediate an artifact that drifted from canonical content.

WRITE INFO: INFORM reads to understand the audit report construction.
CONSTRUCT executes CHAPTER 3 to produce the report. AUDIT verifies a report
or this document against this how-to.


## CHAPTER 2: CONTEXT — TECH & PATTERNS


### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=MARKDOWN, TECH=YAML (BARREL), TECH=NODE (ts-node).


### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SINGLE_TOOL_THREE_FLAVORS, ARCH_PATTERN=BARREL_RESOLUTION.


### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMMAND (each VERB is a command), DESIGN_PATTERN=REGISTRY (BARREL resolves TOOL_ID).


### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH (frontmatter is the only header), VISUAL_PATTERN=NUMBERED_SECTIONS.


## CHAPTER 3: STEPS


### SECTION 01-PRECONDITIONS

WRITE INFO: the audit run is complete — the module-root, the snapshot name
and the results (per-CHAPTER/SECTION verdicts, gate counts, FIXES,
recommendations) are known.

IF module-root is empty THEN STOP_PIPELINE with REPORT=FAIL
ELSE IF snapshot-name is empty THEN STOP_PIPELINE with REPORT=FAIL
ELSE IF results is empty THEN STOP_PIPELINE with REPORT=FAIL
ELSE CONTINUE

### SECTION 02-RUN-BUILDER

WRITE INFO: the same tool runs three flavors: --action=create (write if absent), --action=audit (verify, exit 0=PASS), --action=fix (remediate to canonical content).
INVOKE --tool=build-audit-summary --action=create --snapshot=<docs/audits/<snapshot-name>> --results=<results>
WRITE INFO: WAIT for RESULT
IF RESULT != PASS THEN STOP_PIPELINE with REPORT=FAIL
ELSE CONTINUE

### SECTION 03-VERIFY-ARTIFACT

WRITE INFO: the same tool audits the produced snapshot: --action=audit
verifies audit.summary.md exists and matches the canonical report of the
results (exit 0 = PASS); --action=fix restores it.

INVOKE --tool=build-audit-summary --action=audit --snapshot=<docs/audits/<snapshot-name>> --results=<results>
WRITE INFO: WAIT for RESULT
IF RESULT != PASS THEN STOP_PIPELINE with REPORT=FAIL
ELSE CONTINUE

### SECTION 04-PRUNE-OLD-RUNS

INVOKE --tool=prune-old-runs --path=<docs/audits/>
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
