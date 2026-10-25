---
file: nestjs-akuri-oma-module.md
doc-type: ORCHESTRATOR
level: L3
area: A2
position: 1
title: AUDIT_NESTJS_AKURI_OMA_MODULE
summary: >-
  Orchestrated artifact-by-artifact audit of a NestJS module in an
  akuri-oma monorepo. 09 STEPS run in order, never skip, never reverse. Each
  STEP invokes single-purpose DETERMINISTIC TOOLS by TOOL_ID through the BARREL
  and closes with a REPORT. Use modes: INFORM, CONSTRUCT, AUDIT.
entry:
  required: [module-name, backend-root, supradomain, gate-root]
scope: the nestjs-akuri-oma-module specification
---

# AUDIT_NESTJS_AKURI_OMA_MODULE


## CHAPTER 1: PURPOSE & USE MODES


### SECTION 01-PURPOSE

WRITE INFO: This ORCHESTRATOR runs a module audit step by step into the
nestjs-akuri-oma-monorepo backend. The audit is artifact-by-artifact orchestrated:
each STEP is a named set of actions, runs in order, and maps to a deterministic
TOOL under its FOLDER.

WRITE RULE: steps run in order. Never skip. Never reverse.

WRITE INFO: The module is APPROVED only when STEP 06 (final gate) and STEP 07
(unit tests) both REPORT PASS.


### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT.

WRITE INFO: INFORM reads this document to understand the audit pipeline.
CONSTRUCT executes the STEPS to audit a module. AUDIT verifies a module or
another document against this orchestrator.


## CHAPTER 2: CONTEXT — TECH & PATTERNS


### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=NESTJS, TECH=TYPESCRIPT, TECH=JEST, TECH=PYTHON.
See catalog references for adoption cases.


### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=LAYERED_MODULE (domain / application / infrastructure).
ARCH_PATTERN=PORTS_N_ADAPTERS. See catalog.


### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SINGLE_PURPOSE_TOOL (one tool per check).
DESIGN_PATTERN=BARREL_RESOLUTION (invoke by TOOL_ID). See catalog.


### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=CANONICAL_FIELD_ORDER.
VISUAL_PATTERN=NUMBERED_FOLDERS (NN-<verb>-<target>). See catalog.


## CHAPTER 3: STEPS


### SECTION 01-ENTRY-GATE-AND-LOCATE-THE-MODULE

WRITE RULE: the process requires 4 ENTRY ARGUMENTS before any STEP runs:
module-name, backend-root, supradomain, gate-root. The runtime MUST solicit
them explicitly from the invoker at the start, or LOCATE them when they are
deterministically discoverable. It never invents a module to audit.

INVOKE --tool=check-entry-args --required=module-name --required=backend-root --required=supradomain --required=gate-root
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=ABORT "Missing required ENTRY ARGUMENT. Nothing to audit."
  STOP with REPORT=FAIL
CONTINUE
WRITE INFO: SET moduleRoot = <backend-root>/src/modules/<supradomain>/<module-name>
SET gate = <gate-root>
WRITE INFO: moduleRoot and gate are derived ONLY from the validated ENTRY
ARGUMENTS. No default, no guess.

INVOKE --tool=check-path-exists --path=<moduleRoot>
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=ABORT "Module '<module-name>' not found. Aborting."
  STOP with REPORT=FAIL
CONTINUE
INVOKE --tool=check-not-empty --path=<moduleRoot>
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=ABORT "Module '<module-name>' is empty. Nothing to audit."
  STOP with REPORT=FAIL
CONTINUE
READ <moduleRoot>/README.md
READ <moduleRoot>/docs/error-catalog.md
READ <moduleRoot>/docs/info/01-purpose.md
READ <moduleRoot>/docs/info/02-strategies.md
READ <moduleRoot>/docs/info/03-capabilities.md
READ <moduleRoot>/docs/info/04-coherence.md
WRITE INFO: READ grounds the auditor in the module's declared intent before
checking its structure. Missing docs are flagged in STEP 05 and STEP 08.

REPORT PASS


### SECTION 02-AUDIT-DOMAIN

WRITE INFO: Audits the domain/ tree folder by folder: entities, enums, errors,
types, events, contracts, transversal.

WRITE INFO: -- 2.1 entities
LOCATE <moduleRoot>/domain/entities/*.entity.ts
LOOP over entities DO
  INVOKE --tool=check-single-class-per-file --path=<entity>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=CRITICAL "File declares multiple entities. One per file."
  CONTINUE
  INVOKE --tool=identify-entity-type --path=<entity>
  IF result == NEW_TYPE THEN
WRITE INFO:     COLLECT --severity=INFO "New entity type detected — document handling."
  CONTINUE
  INVOKE --tool=check-canonical-field-order --path=<entity>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=CRITICAL "<entity> deviates from canonical field order."
  CONTINUE
  INVOKE --tool=check-dual-status --path=<entity>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=CRITICAL "Dual-status/getter/JSDoc violation."
  CONTINUE
  INVOKE --tool=check-entity-base-class --path=<entity>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=CRITICAL "Entity extends BaseDualStatusEntity but violates base-class contract."
  CONTINUE
  INVOKE --tool=check-static-reconstruct --path=<entity>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=CRITICAL "Lacks the static reconstruct() factory."
  CONTINUE
  INVOKE --tool=check-obsolete-exempt --path=<entity>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=WARNING "Obsolete @akuri-exempt marker contradicts code."
  CONTINUE
  INVOKE --tool=check-entity-tests --path=<entity>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=WARNING "No state-transition unit tests."
  CONTINUE
  INVOKE --tool=check-audit-block --path=<entity>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=WARNING "Entity header lacks the audit block."
  CONTINUE
END
WRITE INFO: -- 2.2 enums
LOCATE <moduleRoot>/domain/enums/*.enum.ts
LOOP over enums DO
  INVOKE --tool=check-string-enum --path=<enum>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=CRITICAL "Numeric enum. String enums only."
  CONTINUE
  INVOKE --tool=check-workflow-enum-naming --path=<enum>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=WARNING "Workflow status does not match *WorkflowStatus."
  CONTINUE
END
WRITE INFO: -- 2.3 errors
LOCATE <moduleRoot>/domain/errors/*
INVOKE --tool=check-errors-barrel --path=<moduleRoot>/domain/errors/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "domain/errors/ lacks the index.ts barrel."
CONTINUE
LOOP over errors DO
  INVOKE --tool=check-error-extends-domain --path=<error>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=CRITICAL "Error does not extend DomainError."
  CONTINUE
  INVOKE --tool=check-error-naming --path=<error>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=WARNING "Error does not follow <Module><Error>Error naming."
  CONTINUE
END
WRITE INFO: -- 2.4 types
LOCATE <moduleRoot>/domain/types/*.ts
LOOP over types DO
  INVOKE --tool=check-type-interface --path=<type>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=CRITICAL "Type is a class. Contracts are interfaces."
  CONTINUE
  INVOKE --tool=check-type-anemic --path=<type>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=WARNING "Type is not flat/anemic. Behaviour belongs to entity."
  CONTINUE
END
WRITE INFO: -- 2.5 events
LOCATE <moduleRoot>/domain/events/*.ts
LOOP over events DO
  INVOKE --tool=check-event-prefix --path=<event>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=WARNING "Event lacks the <Module> prefix."
  CONTINUE
  INVOKE --tool=check-event-constants --path=<event>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=CRITICAL "Event uses a magic string."
  CONTINUE
END
WRITE INFO: -- 2.6 contracts
INVOKE --tool=check-contracts-structure --path=<moduleRoot>/domain/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Contracts not in canonical 4-subfolder layout."
CONTINUE
INVOKE --tool=check-inputs-file --path=<moduleRoot>/domain/contracts/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Inputs missing or not flat/anemic."
CONTINUE
INVOKE --tool=check-outputs-separated --path=<moduleRoot>/domain/contracts/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Read-models missing or embedded in ports."
CONTINUE
WRITE INFO: LOCATE <moduleRoot>/domain/contracts/ports-repository/*.port.ts
LOOP over port-repositories DO
  INVOKE --tool=check-port-token --path=<port>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=CRITICAL "Port lacks the IoC token or embeds implementation."
  CONTINUE
END
WRITE INFO: -- 2.7 domain transversal
INVOKE --tool=check-no-repository-in-domain --path=<moduleRoot>/domain/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=CRITICAL "Repository under domain/. It lives in infrastructure/."
CONTINUE
INVOKE --tool=check-no-framework-in-domain --path=<moduleRoot>/domain/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=CRITICAL "Framework artifact under domain/."
CONTINUE
INVOKE --tool=check-no-loose-domain-files --path=<moduleRoot>/domain/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Loose file in the domain/ root."
CONTINUE
INVOKE --tool=check-naming-consistency --path=<moduleRoot>/domain/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Naming inconsistency in domain/."
CONTINUE
WRITE INFO: REPORT PASS

### SECTION 03-AUDIT-APPLICATION

WRITE INFO: Audits the application/ tree: core CRUD, lifecycle, operation,
listeners, services, transversal.

WRITE INFO: -- 3.1 core CRUD
LOCATE <moduleRoot>/application/use-cases/core/*/
LOOP over core-folders DO
  INVOKE --tool=check-core-crud-set --path=<core-folder>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=CRITICAL "Core set incomplete: <missing verbs>."
  CONTINUE
  INVOKE --tool=check-core-only-crud --path=<core-folder>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=CRITICAL "Non-CRUD use case in core/. Move to operation/."
  CONTINUE
END
WRITE INFO: -- 3.2 lifecycle
WRITE INFO: Lifecycle handling accepts TWO patterns: (a) lifecycle/<entity>/ folder with 5
use-case files (traditional), or (b) LifecycleRegistry registration in the module (no files).
LOCATE <moduleRoot>/application/use-cases/lifecycle/*/
LOOP over lifecycle-folders DO
  INVOKE --tool=check-lifecycle-set --path=<lifecycle-folder> --module-root=<moduleRoot>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=CRITICAL "Lifecycle set incomplete: <missing>."
  CONTINUE
END
INVOKE --tool=check-lifecycle-registry --path=<moduleRoot>
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Lifecycle registry check: <detail> — lifecycle may use file pattern."
CONTINUE
WRITE INFO: -- 3.3 operation
LOCATE <moduleRoot>/application/use-cases/operation/*/
LOOP over operation-folders DO
  INVOKE --tool=check-operation-folder --path=<operation-folder>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=WARNING "Operation folder not grouped by subdomain."
  CONTINUE
END
WRITE INFO: -- 3.4 listeners
LOCATE <moduleRoot>/application/listeners/*.listener.ts
LOOP over listeners DO
  INVOKE --tool=check-listener-constants --path=<listener>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=CRITICAL "Listener uses a magic event string."
  CONTINUE
END
WRITE INFO: -- 3.5 services
LOCATE <moduleRoot>/application/services/*.service.ts
INVOKE --tool=check-services --path=<moduleRoot>/application/services/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=INFO "No application services — valid when no shared logic."
CONTINUE
WRITE INFO: -- 3.6 application transversal
INVOKE --tool=check-no-loose-use-cases --path=<moduleRoot>/application/use-cases/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=CRITICAL "Loose use case in the use-cases/ root."
CONTINUE
INVOKE --tool=check-no-subdomain-folder --path=<moduleRoot>/application/use-cases/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Legacy subdomain folder found. Rename to operation/."
CONTINUE
INVOKE --tool=check-no-stub-use-cases --path=<moduleRoot>/application/use-cases/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=CRITICAL "Stub use case found: <marker>."
CONTINUE
INVOKE --tool=check-use-cases-paginated --path=<moduleRoot>/application/use-cases/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Find-all/list use case not paginated."
CONTINUE
INVOKE --tool=check-use-case-spec --path=<moduleRoot>/application/use-cases/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Use case has no unit test."
CONTINUE
INVOKE --tool=check-naming-consistency --path=<moduleRoot>/application/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Naming inconsistency in application/."
CONTINUE
WRITE INFO: REPORT PASS

### SECTION 04-AUDIT-INFRASTRUCTURE

WRITE INFO: Audits the infrastructure/ tree: controllers, dtos, adapters,
repositories, transversal.

WRITE INFO: -- 4.1 controllers
LOCATE <moduleRoot>/infrastructure/http/controllers/*.controller.ts
LOOP over controllers DO
  INVOKE --tool=check-controller-split --path=<controllers-dir>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=CRITICAL "Monolithic controller. Split by concern."
  CONTINUE
  INVOKE --tool=check-crud-controller --path=<controllers-dir>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=CRITICAL "CRUD controller missing or exposes non-CRUD verbs."
  CONTINUE
  INVOKE --tool=check-lifecycle-controller --path=<controllers-dir> --module-root=<moduleRoot>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=CRITICAL "Lifecycle controller missing."
  CONTINUE
  INVOKE --tool=check-endpoint-contract --path=<controllers-dir>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=WARNING "Endpoint contract violation."
  CONTINUE
  INVOKE --tool=check-swagger-completeness --path=<controllers-dir>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=WARNING "Swagger gap on <controller>."
  CONTINUE
  INVOKE --tool=check-controller-spec --path=<controllers-dir>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=WARNING "Controller has no/partial unit test."
  CONTINUE
END
WRITE INFO: -- 4.2 dtos
INVOKE --tool=check-dto-separated --path=<moduleRoot>/infrastructure/http/dtos/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "DTOs not separated into request/ and response/."
CONTINUE
WRITE INFO: LOCATE <moduleRoot>/infrastructure/http/dtos/**/*.dto.ts
LOOP over response-dtos DO
  INVOKE --tool=check-response-dto --path=<response-dto>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=WARNING "Response DTO lacks a static from(...) mapper."
  CONTINUE
END
WRITE INFO: -- 4.3 adapters
INVOKE --tool=check-adapters --path=<moduleRoot>/infrastructure/adapters/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=INFO "No adapters/ — valid when ports live in repositories/."
CONTINUE
WRITE INFO: -- 4.4 repositories
LOCATE <moduleRoot>/infrastructure/repositories/*.repository.ts
LOOP over repositories DO
  INVOKE --tool=check-repository-adapters --path=<repositories-dir>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=CRITICAL "Domain port has no adapter."
  CONTINUE
  INVOKE --tool=check-repository-spec --path=<repository>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=WARNING "Repository has no unit test."
  CONTINUE
END
WRITE INFO: -- 4.5 infrastructure transversal
INVOKE --tool=check-zero-entities-infra --path=<moduleRoot>/infrastructure/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=CRITICAL "Entity under infrastructure/. Entities live in domain/."
CONTINUE
INVOKE --tool=check-cross-module-imports --path=<moduleRoot>
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=CRITICAL "Cross-module import in <file>."
CONTINUE
INVOKE --tool=check-naming-consistency --path=<moduleRoot>/infrastructure/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Naming inconsistency in infrastructure/."
CONTINUE
WRITE INFO: -- 4.6 cross-cutting pattern checks (optional)
WRITE INFO: tools/05-audit-patterns/ audits whole-backend cross-cutting invariants
(idempotency, outbox, media pipeline, storage rules, upload pipeline). They run
ONLY when the backend implements the pattern, and they take the backend src root,
not moduleRoot. They are registered in the BARREL for resolve by any auditor.
IF <backend implements pattern idempotency> THEN
  INVOKE --tool=check-idempotency --path=<backend-root>/src/
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=WARNING "Idempotency pattern incomplete: <detail>."
  CONTINUE
END
IF <backend implements pattern outbox> THEN
  INVOKE --tool=check-outbox --path=<backend-root>/src/
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=WARNING "Outbox pattern incomplete: <detail>."
  CONTINUE
END
IF <backend implements pattern media-pipeline> THEN
  INVOKE --tool=check-media-pipeline --path=<backend-root>/src/
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=WARNING "Media pipeline incomplete: <detail>."
  CONTINUE
END
IF <backend implements pattern storage-rules> THEN
  INVOKE --tool=check-storage-rules --path=<backend-root>/src/
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=WARNING "Storage rules hardened policy missing: <detail>."
  CONTINUE
END
IF <backend implements pattern upload-pipeline> THEN
  INVOKE --tool=check-upload-pipeline --path=<backend-root>/src/
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=WARNING "Upload pipeline routing incorrect: <detail>."
  CONTINUE
END
WRITE INFO: REPORT PASS

### SECTION 05-AUDIT-DOCS

WRITE INFO: Audits the docs/ tree: info, error-catalog, audits, root+README,
transversal.

WRITE INFO: -- 5.1 docs/info
INVOKE --tool=check-info-canonical --path=<moduleRoot>/docs/info/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=CRITICAL "Missing canonical doc: <file>."
CONTINUE
INVOKE --tool=check-info-prefix --path=<moduleRoot>/docs/info/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Non-canonical numeric prefix in docs/info/."
CONTINUE
WRITE INFO: -- 5.2 error-catalog
INVOKE --tool=check-error-catalog-doc --path=<moduleRoot>/docs/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Missing docs/error-catalog.md."
CONTINUE
INVOKE --tool=check-docs-root-clean --path=<moduleRoot>/docs/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Unexpected artifact in the docs/ root."
CONTINUE
WRITE INFO: -- 5.3 audits
INVOKE --tool=check-audits-dated --path=<moduleRoot>/docs/audits/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Non-dated folder in docs/audits/."
CONTINUE
INVOKE --tool=check-audits-max --path=<moduleRoot>/docs/audits/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Too many audit snapshots. Keep at most 3."
CONTINUE
WRITE INFO: -- 5.4 README
INVOKE --tool=check-readme --path=<moduleRoot>/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Missing README.md."
CONTINUE
WRITE INFO: -- 5.5 docs transversal
INVOKE --tool=check-declared-built --path=<moduleRoot>/docs/info/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "docs/info/ contradicts A3."
CONTINUE
INVOKE --tool=check-naming-consistency --path=<moduleRoot>/docs/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Naming inconsistency in docs/."
CONTINUE
WRITE INFO: REPORT PASS

### SECTION 06-RUN-FINAL-GATE

WRITE INFO: Runs the deterministic gate audit-oma.ts and requires 0 critical,
0 warning, 0 mechanical INFO.

INVOKE --tool=check-path-exists --path=<gate>/audit-oma.ts
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=ABORT "Deterministic gate audit-oma.ts not found."
  STOP with REPORT=FAIL
CONTINUE
INVOKE --tool=run-final-gate --module=<module-name> --gate=<gate>
WRITE INFO: EXECUTE audit-oma.ts --module=<module-name>

INVOKE --tool=check-gate-result --module=<module-name> --gate=<gate>
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=ABORT "Gate FAIL: <n> critical, <n> warning, <n> INFO."
  STOP with REPORT=FAIL
CONTINUE
WRITE INFO: REPORT PASS

### SECTION 07-RUN-UNIT-TESTS

WRITE INFO: Runs the module's full unit-test suite and requires 0 failures.

INVOKE --tool=check-test-runner --path=<backend-root>
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=ABORT "Test runner not found."
  STOP with REPORT=FAIL
CONTINUE
INVOKE --tool=run-jest --module=<moduleRoot> --cwd=<backend-root> --silent
WRITE INFO: EXECUTE jest <moduleRoot> --silent

INVOKE --tool=check-jest-result --module=<moduleRoot> --cwd=<backend-root>
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=ABORT "Unit tests FAIL: <n>/<m> suites, <n> failures."
  STOP with REPORT=FAIL
CONTINUE
WRITE INFO: REPORT PASS

### SECTION 08-AUDIT-DOCS-CONTENT

WRITE INFO: Evaluates the CONTENT of module docs: real substance, no fillers,
no contradictions with A3. STEP 05 verifies files exist; STEP 08 verifies
content is useful.

WRITE INFO: -- 8.1 docs/info content
INVOKE --tool=check-no-filler --path=<moduleRoot>/docs/info/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Doc is generic filler: <detail>."
CONTINUE
INVOKE --tool=check-references-exist --path=<moduleRoot>
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Doc references non-existent A3 artifact."
CONTINUE
INVOKE --tool=check-built-declared --path=<moduleRoot>
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "A3 artifact is not described in docs/info/."
CONTINUE
INVOKE --tool=check-warnings-doc --path=<moduleRoot>/docs/info/05-warnings.md
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Approved exception without a 05-warnings.md entry."
CONTINUE
WRITE INFO: -- 8.2 error-catalog content
INVOKE --tool=check-error-catalog-content --path=<moduleRoot>
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Error not cataloged or invented code in catalog."
CONTINUE
WRITE INFO: -- 8.3 README content
INVOKE --tool=check-readme-substance --path=<moduleRoot>/README.md
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "README is a template/placeholder."
CONTINUE
INVOKE --tool=check-readme-links --path=<moduleRoot>
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "README references a non-existent path."
CONTINUE
WRITE INFO: REPORT PASS

### SECTION 09-REPORT

WRITE INFO: Materializes the audit result as evidence: the dated snapshot
folder docs/audits/audit-<YYYYMMDD-HHMMSS>/ containing audit.summary.md
and the gate evidence audit-oma-report.json. STEP 09 ALWAYS RUNS, regardless
of the gate verdict. The report reflects the audited CHAPTERS/SECTIONS with
their PASS/FAIL result, the FIXES applied in this run and the recommended
points for the NEXT audit.

INVOKE --tool=check-path-exists --path=<moduleRoot>/docs/info/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=ABORT "docs/info/ missing. Create it before reporting."
  STOP with REPORT=FAIL
CONTINUE
WRITE INFO: SET snapshotName = audit-<YYYYMMDD-HHMMSS>
WRITE INFO: snapshotName is UTC-dated, e.g. audit-20260917-062740.

INVOKE --tool=make-dir --path=<moduleRoot>/docs/audits/
IF result != PASS THEN
  STOP with REPORT=FAIL
CONTINUE
INVOKE --tool=make-dir --path=<moduleRoot>/docs/audits/<snapshotName>/
IF result != PASS THEN
  STOP with REPORT=FAIL
CONTINUE
WRITE --target=<snapshotName>/results.json
WRITE INFO: Structured evidence of this run: module, snapshot, date, method
(this ORCHESTRATOR, STEPS 01-09), verdict, gate counts, one entry per audited
CHAPTER/SECTION with its PASS/FAIL result, the FIXES applied and the
recommendations for the NEXT audit. This is the single source of truth of the
report; the summary is derived from it.
END
INVOKE --tool=build-audit-summary --action=create --snapshot=<moduleRoot>/docs/audits/<snapshotName> --results=<snapshotName>/results.json
WRITE INFO: how-to-report-audit renders audit.summary.md inside the snapshot.
IF result != PASS THEN
  STOP with REPORT=FAIL
CONTINUE
INVOKE --tool=run-final-gate --module=<module-name> --gate=<gate> --json --out=<snapshotName>/audit-oma-report.json
WRITE INFO: EXECUTE audit-oma.ts --module=<module-name> --json > <snapshotName>/audit-oma-report.json

INVOKE --tool=prune-old-runs --path=<moduleRoot>/docs/audits/
WRITE INFO: If more than 3 dated runs: delete the oldest (never archived).

INVOKE --tool=check-audits-dated --path=<moduleRoot>/docs/audits/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "docs/audits/ contains non-dated folders."
CONTINUE
INVOKE --tool=check-audits-max --path=<moduleRoot>/docs/audits/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "More than 3 snapshots kept. Prune the oldest."
CONTINUE
INVOKE --tool=build-audit-summary --action=audit --snapshot=<moduleRoot>/docs/audits/<snapshotName> --results=<snapshotName>/results.json
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "audit.summary.md does not match the run results."
CONTINUE
WRITE INFO: REPORT PASS

## CHAPTER 4: EVALUATION & CLOSING


### SECTION 01-EVALUATION

WRITE INFO: The audit closes when every STEP has run and reported.

WRITE RULE: any ABORT stops the run immediately and reports the STEP + finding.
WRITE RULE: any CRITICAL/WARNING/INFO finding is collected and the run continues
only to collect the full picture.
WRITE RULE: the module is APPROVED only when STEP 06 PASS and STEP 07 PASS.
WRITE RULE: STEP 09 RUNS REGARDLESS of the gate verdict.


### SECTION 02-REPORT

WRITE INFO: REPORT format, produced by the last STEP:

WRITE INFO:   VERDICT: PASS | FAIL
WRITE INFO:   RESULT:  <PASS | FAIL>
WRITE INFO:   DETAILS: <TOOL_ID and its output>

WRITE INFO: The audit summary (docs/audits/<snapshotName>/audit.summary.md)
is written in the SAME language as this document: SECTION blocks, INVOKE
--tool, COLLECT --severity, REPORT STEP NN.
