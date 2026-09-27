---
file: angular-akuri-endpoints-page.md
doc-type: ORCHESTRATOR
level: L3
area: A2
position: 1
title: EVAL_ANGULAR_AKURI_ENDPOINTS_PAGE
summary: Orchestrated STAGE-1 evaluation of the ENDPOINT FUNCTIONALITY of an
  Angular page. Runs against the live backend / swagger — NO graphical UI. Two
  areas never merge (contract + functional) and each has its own gate. PASS of
  both gates AUTHORIZES Stage 2 (real page) via the sibling angular-akuri-ux-ui-page.
entry:
  required: [page-root, api-base]
scope: the angular-akuri-endpoints-page specification
---

# EVAL_ANGULAR_AKURI_ENDPOINTS_PAGE

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: - ## CHAPTER 1: PURPOSE & USE MODES

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: see the technology sections of this repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: - ## CHAPTER 1: PURPOSE & USE MODES

- ### SECTION 01-PURPOSE
WRITE INFO: This ORCHESTRATOR runs a Stage-1 endpoint evaluation of an Angular
page step by step: it locates the page and its data-services, audits the endpoint
CONTRACT (method + relative path + typed request/response + no double-write of
the base), then RUNS the endpoints against a LIVE backend / swagger and records
functional results. It is the Stage-1 half of the two-stage page mechanism; the
sibling `angular-akuri-ux-ui-page` performs Stage 2 (real page) and only runs
after BOTH gates of this mechanism report PASS.

Use modes:
- INFORM: read the two-area analysis without writing.
- CONSTRUCT: scaffold/repair the data-service contracts this mechanism audits.
- AUDIT: run the deterministic evaluation (default).

- ## CHAPTER 2: KEYWORDS

| Keyword | Meaning |
|---------|---------|
| `STEP <NN> <VERB> <TARGET>` | Declares an evaluation step. Runs in order. |
| `FOLDER tools/<grupo>/` | Tool folder that implements this step. |
| `ARGS <a> <b> …` | Inputs the step needs. |
| `CONFIRM EXISTENCE OF <path>` | Entry gate: path exists → CONTINUE, else ABORT. |
| `CONFIRM NOT EMPTY <path>` | Entry gate: path not empty → CONTINUE. |
| `CONFIRM <condition>` | Assert a condition on the audited artifacts. |
| `SET <var> = <value>` | Bind a context variable. |
| `USE TOOL tools/<grupo>/check-*.ts ARGS <pageRoot>` | Run the single-purpose tool. |
| `FOR EACH <item> IN <list> DO … END` | Loop over a located list. |
| `IF OK → CONTINUE` / `IF NOT → <SEVERITY>` | Branch on tool/gate result. |
| `FEEDBACK "<message>"` | Message surfaced to the user. |
| `REPORT STEP <NN>: <VERDICT>` | Close the step. |
| `EXECUTE <command>` | Run the deterministic gate/build runner. |

Severity: `ABORT` stops the run (gate FAIL) · `CRITICAL` finding (gate FAIL) ·
`WARNING` finding · `INFO` advisory. Every step opens with a `CONFIRM EXISTENCE`
entry gate (`IF NOT → ABORT` + FEEDBACK).

- ## CHAPTER 3: STEPS

### STEP 01 — LOCATE THE PAGE & ITS DATA-SERVICES
```
FOLDER  tools/01-locate-page/
ARGS    <pageRoot> [--module=<module>]

ACTIONS:
  1. CONFIRM EXISTENCE OF <pageRoot>/<stem>.page.ts
     → IF OK: CONTINUE → IF NOT: ABORT  FEEDBACK "Page '<stem>' not found."
  2. CONFIRM NOT EMPTY <pageRoot>
     → IF OK: CONTINUE → IF NOT: ABORT  FEEDBACK "Page exists but is empty."
  3. USE TOOL tools/01-locate-page/check-locate-page.ts ARGS <pageRoot>
     → IF data-services (business/data/*.ts) = 0 → ABORT
       FEEDBACK "No data-services — nothing to evaluate at endpoint level."
  4. SET pageRoot = <modulesRoot>/<module>/pages/<stem>
     SET apiBase  = <api-base> (entry: live backend / swagger base)
  5. REPORT STEP 01: PASS — N data-service(s) to evaluate.
END STEP
WRITE INFO: content
```

### STEP 02 — AUDIT ENDPOINT CONTRACT — ÁREA A
```
FOLDER  tools/02-audit/
ARGS    <pageRoot> module page

ACTIONS:
  2.1 AUDIT contract of every declared endpoint
      CONFIRM method is canonical (GET/POST/PUT/PATCH/DELETE/OPTIONS/HEAD)
      CONFIRM path is RELATIVE (api base resolved once by sdk/env, not inline)
      CONFIRM request/response TYPED (no `any`)
        USE TOOL tools/02-audit/check-endpoint-contract.ts ARGS <pageRoot>
        → IF NOT: CRITICAL/WARNING "<detail> (endpoint-contract)."
  2.2 AUDIT no-double-write of the base & contract
      CONFIRM API base declared ONCE (sdk/env/interceptor), not per service
      CONFIRM no (method,path) duplicated across data-services
        USE TOOL tools/02-audit/check-no-double-write.ts ARGS <pageRoot>
        → IF NOT: CRITICAL "<detail> (no-double-write)."
  REPORT STEP 02: PASS — 0/… findings by rule.
END STEP
WRITE INFO: content
```

### STEP 03 — RUN ENDPOINTS AGAINST LIVE BACKEND — ÁREA B (Stage 1, no UI)
```
FOLDER  tools/03-run/
ARGS    <pageRoot> --base=<api-base> [expectations via docs/testing/endpoints/expectations.json]

ACTIONS:
  3.1 EXECUTE node tools/dist/03-run/run-endpoints.js <pageRoot> --base=<api-base>
      (or ts-node run-endpoints.ts) — real HTTP against backend/swagger, NO UI.
      · without expectations: 2xx = PASS · with expectations.json: exact status match
  3.2 USE TOOL tools/03-run/check-stage1-result.ts ARGS <pageRoot>
      → writes docs/reports/gate-stage1.json {"verdict":"PASS|FAIL"}
      → IF NOT PASS: ABORT Stage 2  FEEDBACK "A endpoint devolvió FAIL — no abrir la página."
  REPORT STEP 03: PASS — functional N/N.
END STEP
WRITE INFO: content
```

### STEP 04 — RUN FINAL GATE (both areas, independently)
```
FOLDER  tools/04-run-gate/   (runner: run-endpoints-gate.ts, compile with tsc)
ARGS    <pageRoot> --base=<api-base>

ACTIONS:
  1. CONFIRM EXISTENCE OF tools/dist/04-run-gate/run-endpoints-gate.js (compiled)
     → IF NOT → ABORT  FEEDBACK "Compiled gate not found. Run tsc -p tools/tsconfig.json."
  2. EXECUTE node tools/dist/04-run-gate/run-endpoints-gate.js <pageRoot> --base=<api-base> --root=<mech>
  3. CONFIRM ÁREA A (contract) = 0 critical · 0 warning → IF NOT → ABORT
  4. CONFIRM ÁREA B (functional) = 0 FAIL → IF NOT → ABORT
  5. REPORT STEP 04: PASS — both areas compliant.
END STEP
WRITE INFO: content
```

### STEP 05 — REPORT (snapshot + ledger)
```
FOLDER  tools/05-report/
ARGS    <pageRoot> module page

ACTIONS:
  1. CONFIRM EXISTENCE OF <pageRoot>/docs/reports/
  2. SET snapshotName = report-<YYYYMMDD-HHMMSS> (UTC)
  3. CREATE <pageRoot>/docs/reports/<snapshotName>/
  4. COLLECT stages.json + 00-summary.md (how-to-report/build-endpoint-summary)
  5. USE TOOL tools/05-report/check-audit-summary.ts ARGS <pageRoot>
     → IF NOT: FAIL "Latest run incomplete."
  6. USE TOOL tools/05-report/prune-reports.ts ARGS <pageRoot> [--max 3]
  7. REPORT STEP 09: PASS
END STEP
WRITE INFO: content
```

### STEP 06 — RUN BUILD (frontend verification, non-blocking)
```
FOLDER  tools/06-build/
ARGS    <platform> [--project=<angularProject>]

ACTIONS:
  1. CONFIRM ng at <platform>/node_modules/.bin/ng → IF NOT → ABORT
  2. EXECUTE ng build
  3. CONFIRM 0 errors → IF NOT → ABORT  FEEDBACK "Build FAIL (errors)."
  4. REPORT STEP 06: PASS
END STEP
WRITE INFO: content
```

- ## CHAPTER 4: EXECUTION FLOW

```
STEP 01 LOCATE ──► STEP 02 AUDIT CONTRACT (ÁREA A)
   ──► STEP 03 RUN ENDPOINTS Against Live Backend (ÁREA B, Stage 1)
   ──► STEP 04 FINAL GATE (ÁREA A + ÁREA B)
   ──► STEP 05 REPORT (snapshot + ledger)
   ──► STEP 06 BUILD (non-blocking)
```

- Any `ABORT` stops the run immediately with step + FEEDBACK.
- A page/route is Stage-2-authorized ONLY when STEP 04 PASSES (both areas).
- **The two areas never merge** — each has its own gate and snapshot verdict.
- The page endpoint evaluation is APPROVED when STEP 04 PASSES AND STEP 06 PASSES.
- Fix pipeline: remediate findings and re-run from STEP 01 (never skip).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
