---
file: angular-akuri-oma-module.md
doc-type: ORCHESTRATOR
level: L3
area: A2
position: 1
title: AUDIT_ANGULAR_AKURI_OMA_MODULE
summary: >-
  Orchestrated artifact-by-artifact audit of an Angular module in an
  akuri-oma monorepo. 10 STEPS run in order, never skip, never reverse. Each
  STEP invokes single-purpose DETERMINISTIC TOOLS by TOOL_ID through the BARREL
  and closes with a REPORT. Use modes: INFORM, CONSTRUCT, AUDIT.
entry:
  required: [module-name, frontend-root, gate-root]
scope: the angular-akuri-oma-module specification
---

# AUDIT_ANGULAR_AKURI_OMA_MODULE


## CHAPTER 1: PURPOSE & USE MODES


### SECTION 01-PURPOSE

WRITE INFO: This ORCHESTRATOR runs a module audit step by step into the
angular-akuri-oma-monorepo frontend. The audit is artifact-by-artifact
orchestrated: each STEP is a named set of actions, runs in order, and maps to
a deterministic TOOL under its FOLDER.

WRITE INFO: An ANGULAR MODULE is a folder under
`<frontend-root>/src/app/modules/<module-name>/` whose canonical shape is:
a ROUTES FILE (the entry point, exported as `<MOD>_ROUTES` and lazy-loaded from
`app.routes.ts` via `loadChildren`) plus a `pages/` FOLDER whose PAGES are the
fundamental element. A `shared/` folder MAY exist with elements shared by the
pages. That is the whole contract.

WRITE RULE: steps run in order. Never skip. Never reverse.

WRITE INFO: The module is APPROVED only when STEP 07 (final gate) and STEP 08
(unit tests) both REPORT PASS.

WRITE INFO: the DEEP per-page audit is NOT run here. STEP 03 verifies pages
exist, are canonical in shape and are wired; the page-level depth is delegated
to the ORCHESTRATOR angular-akuri-oma-page.


### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT.

WRITE INFO: INFORM reads this document to understand the audit pipeline.
CONSTRUCT executes the STEPS to audit a module. AUDIT verifies a module or
another document against this orchestrator.


## CHAPTER 2: CONTEXT — TECH & PATTERNS


### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=ANGULAR, TECH=TYPESCRIPT, TECH=JASMINE, TECH=PYTHON.
See catalog references for adoption cases.


### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=ROUTES_DRIVEN_MODULE (a module is a routes file +
pages). ARCH_PATTERN=LAZY_ROUTES (loadChildren from app.routes.ts).
ARCH_PATTERN=PAGE_IN_LAYOUT (every page renders embedded inside a layout;
the layout is POSITIONAL — inherited from the mount parent route, not declared
by the module; a module cannot choose: it is mounted somewhere and gets that
layout). ARCH_PATTERN=SLUG_ROUTES (route path is a free slug, page folder is
NOT forced to equal the route segment; /:id params allowed).


### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SINGLE_PURPOSE_TOOL (one tool per check).
DESIGN_PATTERN=BARREL_RESOLUTION (invoke by TOOL_ID). See catalog.


### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=CANONICAL_FIELD_ORDER.
VISUAL_PATTERN=NUMBERED_FOLDERS (NN-<verb>-<target>). See catalog.


## CHAPTER 3: STEPS


### SECTION 00-AUTHORIZE-AND-LOCATE

WRITE INFO: Before auditing a module, VERIFY the name is AUTHORIZED: English
kebab-case, not on the reserved-words catalog, and unique across the app (a
folder with a <name>.routes.ts marker under src/app — wherever it lives:
modules/, sandbox/, shared/, core/, features/ — or a path registered in
app.routes.ts/main.routes.ts). Only folders WITH their own <name>.routes.ts
ARE modules; a plain folder with the same name is NOT a module.

RULES:
1. PATTERN: name is ^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$ (English kebab ASCII — no
   accents, no uppercase, no underscores).
2. CATALOG: name is NOT on module-reserved-words.json. That catalog grows
   append-only: every build-module --action=create registers the name, so a
   deleted/renamed module's name stays reserved forever.
3. UNIQUENESS: no existing <name>.routes.ts anywhere under src/app, and no
   `path: '<name>'` registered in app.routes.ts / main.routes.ts.

INVOKE --tool=check-module-authorized --root=<frontend-root>/src --module=<module-name>
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=ABORT "Module name '<module-name>' is NOT authorized: <reason>."
  STOP with REPORT=FAIL
CONTINUE
WRITE INFO: In CONSTRUCT mode, a module is CREATED by the deterministic
BUILDERS (not by this orchestrator) — see the how-to chain listed in STEP 01.
After creation, this orchestrator audits the created artifact. Use modes:
INFORM | CONSTRUCT | AUDIT.

REPORT PASS


### SECTION 01-ENTRY-GATE-AND-LOCATE-THE-MODULE

WRITE INFO: A module is CREATED by the deterministic builders BEFORE this
orchestrator audits it. The canonical CREATE pipeline (CONSTRUCT mode, how-to
chain):
  1. build-module --module-dir=<moduleRoot> --entity=<name> --title=<Human
     Title> --layout=<layout> --action=create
     → scaffolds docs/ (info 01-05, error-catalog, audits, README) + pages/ +
     the mandatory HOME page <name>-home (self-contained .page.ts, inline
     template, pageMetadata route/layout) + shared/ + reserves the name.
  2. build-routes --module-dir=<moduleRoot> --module=<name>
     --pages="<folder>|<route>,..." --action=create
     → <name>.routes.ts with <MOD>_ROUTES, root redirect and one lazy
     loadComponent per page; ROUTE PATHS ARE FREE SLUGS (page folders map to
     any route segment, :id/:param supported).
  3. build-page --page-dir=<moduleRoot>/pages/<folder> --page=<folder>
     --layout=<layout> --route=<full>/<route> --action=create
     → per additional page: self-contained .page.ts + docs/.
Then STEP 01 audits the created module.

WRITE RULE: the process requires 3 ENTRY ARGUMENTS before any STEP runs:
module-name, frontend-root, gate-root. The runtime MUST solicit them
explicitly from the invoker at the start, or LOCATE them when they are
deterministically discoverable. It never invents a module to audit.

INVOKE --tool=check-entry-args --required=module-name --required=frontend-root --required=gate-root
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=ABORT "Missing required ENTRY ARGUMENT. Nothing to audit."
  STOP with REPORT=FAIL
CONTINUE
WRITE INFO: SET moduleRoot = <frontend-root>/src/app/modules/<module-name>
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
READ <moduleRoot>/docs/info/01-purpose.md
READ <moduleRoot>/docs/info/02-strategies.md
READ <moduleRoot>/docs/info/03-capabilities.md
READ <moduleRoot>/docs/info/04-coherence.md
WRITE INFO: READ grounds the auditor in the module's declared intent before
checking its structure. Missing docs are flagged in STEP 06 and STEP 09.

REPORT PASS


### SECTION 02-AUDIT-ROUTES

WRITE INFO: Audits the module's routes file: it exists, exports the canonical
constant, is lazy and is wired from app.routes.ts.

WRITE INFO: -- 2.1 routes file
LOCATE <moduleRoot>/<module-name>.routes.ts
INVOKE --tool=check-routes-file --path=<moduleRoot> --module=<module-name>
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=ABORT "Module routes file '<module-name>.routes.ts' missing."
  STOP with REPORT=FAIL
CONTINUE
WRITE INFO: -- 2.2 canonical export
INVOKE --tool=check-routes-export --path=<moduleRoot>/<module-name>.routes.ts --module=<module-name>
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=CRITICAL "Routes file must export const <MOD>_ROUTES: Routes."
CONTINUE
WRITE INFO: -- 2.3 lazy wiring from app.routes.ts
INVOKE --tool=check-app-routes-wired --path=<frontend-root>/src/app/app.routes.ts --module=<module-name>
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=CRITICAL "Module not lazy-loaded (loadChildren) from app.routes.ts."
CONTINUE
WRITE INFO: -- 2.4 redirect root
INVOKE --tool=check-routes-redirect --path=<moduleRoot>/<module-name>.routes.ts
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Routes file lacks a canonical root redirect ('' -> first page)."
CONTINUE
WRITE INFO: -- 2.5 naming consistency
INVOKE --tool=check-naming-consistency --path=<moduleRoot> --scope=routes
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Naming inconsistency in routes."
CONTINUE
WRITE INFO: REPORT PASS

### SECTION 03-AUDIT-PAGES

WRITE INFO: Audits the pages/ tree: it exists, is the fundamental element,
every page folder is canonical and wired into the routes. DEEP page content
is delegated to angular-akuri-oma-page.

WRITE INFO: -- 3.1 pages folder
INVOKE --tool=check-path-exists --path=<moduleRoot>/pages
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=ABORT "pages/ folder missing. A module without pages is not a module."
  STOP with REPORT=FAIL
CONTINUE
INVOKE --tool=check-not-empty --path=<moduleRoot>/pages
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=ABORT "pages/ folder is empty. Nothing to audit."
  STOP with REPORT=FAIL
CONTINUE
WRITE INFO: -- 3.2 page folders
LOCATE <moduleRoot>/pages/*/
LOOP over page-folders DO
WRITE INFO:   SET page = basename(page-folder)
WRITE INFO: TE INFO: A page is a folder with a self-contained <page>.page.ts (inline
  template, no .page.html) + canonical subfolders business/, sections/,
  integrators/, i18n/, docs/. The wired check uses the FOLDER import path
  ('./pages/<page>/<page>.page') — the ROUTE slug may differ (SLUG_ROUTES).
  INVOKE --tool=check-page-canonic --path=<page-folder> --page=<page>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=CRITICAL "Page '<page>' missing its canonical <.page.ts> orchestrator."
  CONTINUE
  INVOKE --tool=check-page-no-router-outlet --path=<page-folder>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=CRITICAL "Page '<page>' renders <router-outlet>. Only layouts do."
  CONTINUE
  INVOKE --tool=check-page-wired-in-routes --routes=<moduleRoot>/<module-name>.routes.ts --page=<page>
  IF result != PASS THEN
WRITE INFO:     COLLECT --severity=CRITICAL "Page '<page>' not wired in the module routes."
  CONTINUE
END
WRITE INFO: -- 3.3 loose files
INVOKE --tool=check-no-loose-files --path=<moduleRoot>/pages
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Loose file in the pages/ root. Pages live in folders."
CONTINUE
WRITE INFO: -- 3.4 naming consistency
INVOKE --tool=check-naming-consistency --path=<moduleRoot>/pages --scope=pages
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Naming inconsistency in pages/."
CONTINUE
WRITE INFO: REPORT PASS

### SECTION 04-AUDIT-SHARED

WRITE INFO: Audits the optional shared/ tree: elements shared by the pages of
the module. Valid when absent — the module is routes + pages only.

WRITE INFO: -- 4.1 shared folder
INVOKE --tool=check-path-exists --path=<moduleRoot>/shared
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=INFO "No shared/ folder — valid when pages do not share elements."
  REPORT PASS
CONTINUE
WRITE INFO: -- 4.2 shared barrel
INVOKE --tool=check-shared-barrel --path=<moduleRoot>/shared
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "shared/ lacks the index.ts barrel."
CONTINUE
WRITE INFO: -- 4.3 cross-module imports
INVOKE --tool=check-no-cross-module-imports --path=<moduleRoot>
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=CRITICAL "Cross-module import in <file>."
CONTINUE
WRITE INFO: -- 4.4 naming consistency
INVOKE --tool=check-naming-consistency --path=<moduleRoot>/shared --scope=shared
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Naming inconsistency in shared/."
CONTINUE
WRITE INFO: REPORT PASS

### SECTION 05-AUDIT-LAYOUT-EMBEDDING

WRITE INFO: Audits that every page renders embedded inside a LAYOUT. A LAYOUT
is a page-with-layout: it owns a <router-outlet>; a page never does. Layouts
live in shared/layouts and are wired in app.routes.ts wrapping the module.

WRITE INFO: -- 5.1 layout wiring
INVOKE --tool=check-layout-embedding --path=<frontend-root>/src/app/app.routes.ts --module=<module-name>
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=CRITICAL "Module routes are not embedded under a layout in app.routes.ts."
CONTINUE
WRITE INFO: -- 5.2 layout router-outlet
INVOKE --tool=check-layout-router-outlet --path=<frontend-root>/src/app/shared/layouts
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=CRITICAL "A layout is missing its <router-outlet>."
CONTINUE
WRITE INFO: REPORT PASS

### SECTION 06-AUDIT-DOCS

WRITE INFO: Audits the docs/ tree: info, README, audits, transversal.

WRITE INFO: -- 6.1 docs/info
INVOKE --tool=check-info-canonical --path=<moduleRoot>/docs/info
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=CRITICAL "Missing canonical doc: <file>."
CONTINUE
WRITE INFO: -- 6.1b docs (module level)
WRITE INFO: docs/ of a module (created from scratch by build-module) is:
docs/info/ (01-purpose, 02-strategies, 03-capabilities, 04-coherence,
05-warnings), docs/error-catalog.md, docs/audits/(dated runs), README.md.
Each page folder carries the SAME docs/ skeleton (info 01-05, error-catalog,
audits) PLUS docs/originals/ holding the prototype/wireframe (usually HTML).

INVOKE --tool=check-error-catalog --path=<moduleRoot>/docs/error-catalog.md
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Missing module error-catalog.md."
CONTINUE
WRITE INFO: -- 6.2 README
INVOKE --tool=check-readme --path=<moduleRoot>/
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Missing README.md."
CONTINUE
WRITE INFO: -- 6.3 audits
INVOKE --tool=check-audits-dated --path=<moduleRoot>/docs/audits
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Non-dated folder in docs/audits/."
CONTINUE
INVOKE --tool=check-audits-max --path=<moduleRoot>/docs/audits
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Too many audit snapshots. Keep at most 3."
CONTINUE
WRITE INFO: -- 6.4 naming consistency
INVOKE --tool=check-naming-consistency --path=<moduleRoot>/docs --scope=docs
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "Naming inconsistency in docs/."
CONTINUE
WRITE INFO: REPORT PASS

### SECTION 07-RUN-FINAL-GATE

WRITE INFO: Runs the deterministic gate audit-angular.ts and requires 0
critical, 0 warning, 0 mechanical INFO.

INVOKE --tool=check-path-exists --path=<gate>/audit-angular.ts
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=ABORT "Deterministic gate audit-angular.ts not found."
  STOP with REPORT=FAIL
CONTINUE
INVOKE --tool=run-final-gate --module=<module-name> --gate=<gate>
WRITE INFO: EXECUTE audit-angular.ts --module=<module-name>

INVOKE --tool=check-gate-result --module=<module-name> --gate=<gate>
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=ABORT "Gate FAIL: <n> critical, <n> warning, <n> INFO."
  STOP with REPORT=FAIL
CONTINUE
WRITE INFO: REPORT PASS

### SECTION 08-RUN-UNIT-TESTS

WRITE INFO: Runs the module's unit-test suite and requires 0 failures.

INVOKE --tool=check-test-runner --path=<frontend-root>
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=ABORT "Test runner not found."
  STOP with REPORT=FAIL
CONTINUE
INVOKE --tool=run-ng-test --module=<moduleRoot> --cwd=<frontend-root> --silent
WRITE INFO: EXECUTE npx ng test <module> --watch=false --silent

INVOKE --tool=check-test-result --module=<moduleRoot> --cwd=<frontend-root>
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=ABORT "Unit tests FAIL: <n>/<m> suites, <n> failures."
  STOP with REPORT=FAIL
CONTINUE
WRITE INFO: REPORT PASS

### SECTION 09-AUDIT-DOCS-CONTENT

WRITE INFO: Evaluates the CONTENT of module docs: real substance, no fillers,
no contradictions with A3. STEP 06 verifies files exist; STEP 09 verifies
content is useful.

WRITE INFO: -- 9.1 docs/info content
INVOKE --tool=check-no-filler --path=<moduleRoot>/docs/info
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
WRITE INFO: -- 9.2 README content
INVOKE --tool=check-readme-substance --path=<moduleRoot>/README.md
IF result != PASS THEN
WRITE INFO:   COLLECT --severity=WARNING "README is a template/placeholder."
CONTINUE
WRITE INFO: REPORT PASS

### SECTION 10-REPORT

WRITE INFO: Materializes the audit result as evidence: the dated snapshot
folder docs/audits/audit-<YYYYMMDD-HHMMSS>/ containing audit.summary.md
and the gate evidence audit-angular-report.json. STEP 10 ALWAYS RUNS,
regardless of the gate verdict. The report reflects the audited CHAPTERS/
SECTIONS with their PASS/FAIL result, the FIXES applied in this run and the
recommended points for the NEXT audit.

INVOKE --tool=check-path-exists --path=<moduleRoot>/docs/info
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
(this ORCHESTRATOR, STEPS 01-10), verdict, gate counts, one entry per audited
CHAPTER/SECTION with its PASS/FAIL result, the FIXES applied and the
recommendations for the NEXT audit. This is the single source of truth of the
report; the summary is derived from it.
END
INVOKE --tool=build-audit-summary --action=create --snapshot=<moduleRoot>/docs/audits/<snapshotName> --results=<snapshotName>/results.json
WRITE INFO: how-to-report-audit renders audit.summary.md inside the snapshot.
IF result != PASS THEN
  STOP with REPORT=FAIL
CONTINUE
INVOKE --tool=run-final-gate --module=<module-name> --gate=<gate> --json --out=<snapshotName>/audit-angular-report.json
WRITE INFO: EXECUTE audit-angular.ts --module=<module-name> --json > <snapshotName>/audit-angular-report.json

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
WRITE RULE: the module is APPROVED only when STEP 07 PASS and STEP 08 PASS.
WRITE RULE: STEP 10 RUNS REGARDLESS of the gate verdict.


### SECTION 02-REPORT

WRITE INFO: REPORT format, produced by the last STEP:

WRITE INFO:   VERDICT: PASS | FAIL
WRITE INFO:   RESULT:  <PASS | FAIL>
WRITE INFO:   DETAILS: <TOOL_ID and its output>

WRITE INFO: The audit summary (docs/audits/<snapshotName>/audit.summary.md)
is written in the SAME language as this document: SECTION blocks, INVOKE
--tool, COLLECT --severity, REPORT STEP NN.
