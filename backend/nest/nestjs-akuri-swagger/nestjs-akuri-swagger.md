---
file: nestjs-akuri-swagger.md
doc-type: ORCHESTRATOR
level: L3
area: A2
position: 1
title: AUDIT_NESTJS_AKURI_SWAGGER
summary: >-
  Orchestrated audit of the Swagger/OpenAPI contract of a NestJS backend
  in an akuri-oma monorepo. 09 STEPS run in order, never skip, never reverse.
  Each STEP invokes single-purpose DETERMINISTIC TOOLS by TOOL_ID through the
  BARREL and closes with a REPORT. Use modes: INFORM, CONSTRUCT, AUDIT.
entry:
  required: [backend-root, base-url, openapi-ref]
scope: the nestjs-akuri-swagger specification
---

# AUDIT_NESTJS_AKURI_SWAGGER


## CHAPTER 1: PURPOSE & USE MODES


### SECTION 01-PURPOSE

WRITE INFO: This ORCHESTRATOR audits the OpenAPI contract served by a NestJS
backend and its consistency with the source tree and the running runtime. It
complements nestjs-akuri-oma-module: that orchestrator audits a module's
functionality artifact-by-artifact; THIS orchestrator audits the generated
Swagger document (serves, validity, smoke, route-vs-contract, annotations,
gate, report).

WRITE RULE: steps run in order. Never skip. Never reverse.

WRITE INFO: The audit is APPROVED only when STEP 07 (final gate) and the
step-level checks REPORT PASS.

WRITE RULE: Dev-only auxiliary segments (default: seed) are excluded from the
gate as INFO. The seed module exists ONLY to create/delete fake data in
dev/local; it never ships to production. Its routes are DEV-ONLY, never FAIL.


### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT.

WRITE INFO: INFORM reads this document to understand the audit pipeline.
CONSTRUCT executes the STEPS to audit a backend's Swagger. AUDIT verifies a
backend or another document against this orchestrator.


## CHAPTER 2: CONTEXT — TECH & PATTERNS


### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=NESTJS, TECH=TYPESCRIPT, TECH=SWAGGER, TECH=OPENAPI.
The backend exposes the Swagger UI at /explorer and the raw document at
/explorer-json. See catalog references for adoption cases.


### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=GLOBAL_PREFIX (routes served under /api via
setGlobalPrefix). ARCH_PATTERN=CONTROLLER_ROUTES (NestJS @Controller +
@Get/@Post/@Put/@Patch/@Delete decorators). See catalog.


### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SINGLE_PURPOSE_TOOL (one tool per check).
DESIGN_PATTERN=BARREL_RESOLUTION (invoke by TOOL_ID). See catalog.


### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=NUMBERED_FOLDERS (NN-<verb>-<target>). See catalog.


## CHAPTER 3: STEPS


### SECTION 01-ENTRY-GATE-AND-LOCATE

WRITE RULE: the process requires 3 ENTRY ARGUMENTS before any STEP runs:
backend-root, base-url, openapi-ref. The runtime MUST solicit them explicitly
from the invoker at the start, or LOCATE them when they are deterministically
discoverable. It never invents a backend to audit.

INVOKE --tool=check-entry-args --required=backend-root --required=base-url --required=openapi-ref
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=ABORT "Missing required ENTRY ARGUMENT. Nothing to audit."
  STOP with REPORT=FAIL
CONTINUE
WRITE INFO: backend-root is the absolute path of the NestJS source tree.
base-url is the running backend origin (e.g. http://127.0.0.1:3156).
openapi-ref is where the raw OpenAPI document lives (e.g. <base-url>/explorer-json).

WRITE RULE: the audit RESULT always lands in A3 (implementation), never in A2.
A2 holds the specification; A3 holds the evidence. <docs> resolves to the
docs/ folder of the A3 backend project that contains <backend-root>
(e.g. backend-root=<repo>/invesnetwork-backend/src -> <docs>=<repo>/invesnetwork-backend/docs).
All snapshot paths below derive from that <docs>.

INVOKE --tool=check-path-exists --path=<backend-root>
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=ABORT "backend-root not found. Aborting."
  STOP with REPORT=FAIL
CONTINUE
INVOKE --tool=check-not-empty --path=<backend-root>
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=ABORT "backend-root is empty. Nothing to audit."
  STOP with REPORT=FAIL
CONTINUE
INVOKE --tool=check-openapi-serves --base=<base-url> --ref=<openapi-ref>
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=ABORT "OpenAPI not served. Start the backend and retry."
  STOP with REPORT=FAIL
CONTINUE
WRITE INFO: REPORT PASS

### SECTION 02-AUDIT-OPENAPI-DOCUMENT

WRITE INFO: Audits the served OpenAPI document structurally: it must parse,
declare paths, and every operation must carry a summary and a description.

INVOKE --tool=check-openapi-valid --ref=<openapi-ref>
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=CRITICAL "OpenAPI invalid or operation missing summary/description."
CONTINUE
WRITE INFO: REPORT PASS

### SECTION 03-RUNTIME-SMOKE

WRITE INFO: Probes every operation declared in the OpenAPI document against
the running base-url with synthetic parameters. A result is classified as:
route-404 (contract declares, backend does not serve), business-404 (valid
route, entity not found), 5xx, timeout, ok, other.

INVOKE --tool=check-endpoints-smoke --base=<base-url> --ref=<openapi-ref> --json --out=<smoke-report.json>
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=CRITICAL "Smoke FAIL: <n> route-404, <n> 5xx, <n> timeout."
CONTINUE
WRITE INFO: REPORT PASS

### SECTION 04-CHECK-ROUTE-VS-CONTRACT

WRITE INFO: Compares the source controller tree against the OpenAPI paths.
Scans @Controller('prefix') + route decorators (single or double quotes),
applies the global --prefix (default api), and reports:
- source-only  : controller routes missing from OpenAPI
- contract-only: OpenAPI paths with no matching controller route

INVOKE --tool=check-route-vs-contract --path=<backend-root> --ref=<openapi-ref> --prefix=api --exclude=seed
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=CRITICAL "Route-vs-contract FAIL: <n> source-only, <n> contract-only."
CONTINUE
WRITE INFO: Routes under the dev-only auxiliary segments (default: seed) are
reported as DEV-ONLY INFO. They never fail the gate.

REPORT PASS


### SECTION 05-AUDIT-ANNOTATIONS

WRITE INFO: Audits the static Swagger annotations on controllers (local tool,
mirrored from the oma-module barrel): @ApiTags, @ApiOperation, @ApiResponse
completeness per controller. All tools are local to this orchestrator; none
imported from another repository.

INVOKE --tool=check-swagger-completeness --path=<backend-root>
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Swagger annotation gap on <controller>."
CONTINUE
WRITE INFO: REPORT PASS

### SECTION 06-RUN-CONSISTENCY-CHECK

WRITE INFO: Verifies the audit chain is coherent: the smoke report used by the
gate was produced by STEP 03 against the SAME base-url and openapi-ref.

INVOKE --tool=check-consistency --smoke=<smoke-report.json> --base=<base-url> --ref=<openapi-ref>
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=ABORT "Smoke report does not match the audited target."
  STOP with REPORT=FAIL
CONTINUE
WRITE INFO: REPORT PASS

### SECTION 07-RUN-FINAL-GATE

WRITE INFO: Runs the deterministic swagger gate on the smoke report. It
requires 0 route-404, 0 5xx, 0 timeout, 0 network errors, and --consistent.

INVOKE --tool=check-swagger-gate --report=<smoke-report.json> --consistent=pass
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=ABORT "Swagger gate FAIL: <n> route-404, <n> 5xx, <n> timeout."
  STOP with REPORT=FAIL
CONTINUE
WRITE INFO: REPORT PASS

### SECTION 08-AUDIT-SNAPSHOTS

WRITE INFO: Verifies the A3 docs/audits/ tree (<docs>=<A3 backend>/docs)
keeps dated snapshots and at most 3. The evidence folder lives in the
IMPLEMENTATION (A3), the specification (A2) only declares this rule.

INVOKE --tool=check-audits-dated --path=<docs>/audits/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Non-dated folder in docs/audits/."
CONTINUE
INVOKE --tool=check-audits-max --path=<docs>/audits/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Too many audit snapshots. Keep at most 3."
CONTINUE
WRITE INFO: REPORT PASS

### SECTION 09-REPORT

WRITE INFO: Materializes the audit result as evidence in A3 (implementation):
the dated snapshot folder <docs>/audits/audit-<YYYYMMDD-HHMMSS>/ containing
audit.summary.md and the raw smoke-report.json, where <docs> is the docs/
folder of the A3 backend project that contains <backend-root>. A2 (this
document) only declares the rule; the evidence never lands in A2.
STEP 09 ALWAYS RUNS, regardless of the gate verdict.

SET snapshotName = audit-<YYYYMMDD-HHMMSS>
WRITE INFO: snapshotName is UTC-dated, e.g. audit-20260920-152411.

INVOKE --tool=make-dir --path=<docs>/audits/
IF result != PASS THEN
  STOP with REPORT=FAIL
CONTINUE
INVOKE --tool=build-audit-summary --out=<docs>/audits --report=<smoke-report.json> --verdict=<pass|fail>
WRITE INFO: Creates <snapshotName>/ and writes audit.summary.md + smoke-report.json.
IF result != PASS THEN
  STOP with REPORT=FAIL
CONTINUE
INVOKE --tool=prune-old-runs --path=<docs>/audits/
WRITE INFO: If more than 3 dated runs: delete the oldest (never archived).

INVOKE --tool=check-audits-max --path=<docs>/audits/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "More than 3 snapshots kept. Prune the oldest."
CONTINUE
WRITE INFO: REPORT PASS

## CHAPTER 4: EVALUATION & CLOSING


### SECTION 01-EVALUATION

WRITE INFO: The audit closes when every STEP has run and reported.

WRITE RULE: any ABORT stops the run immediately and reports the STEP + finding.
WRITE RULE: any CRITICAL/WARNING finding is collected and the run continues
only to collect the full picture.
WRITE RULE: the audit is APPROVED only when STEP 07 PASS.
WRITE RULE: STEP 09 RUNS REGARDLESS of the gate verdict.
WRITE RULE: dev-only auxiliary routes (seed) never fail the gate.


### SECTION 02-REPORT

WRITE INFO: REPORT format, produced by the last STEP:

WRITE INFO:   VERDICT: PASS | FAIL
WRITE INFO:   RESULT:  <PASS | FAIL>
WRITE INFO:   DETAILS: <TOOL_ID and its output>

WRITE INFO: The audit summary (docs/audits/<snapshotName>/audit.summary.md)
is written in the SAME language as this document: SECTION blocks, INVOKE
--tool, COLLECT --severity, REPORT STEP NN.
