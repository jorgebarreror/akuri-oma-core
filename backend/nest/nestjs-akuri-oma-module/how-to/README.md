---
file: README.md
doc-type: README
level: L3
area: A2
position: 0
title: HOW_TO_CATALOG
summary: >-
  Barrel index of the local how-to set of the nestjs-akuri-oma-module
  tool. Resolves each TOOL_ID to its deterministic tool in the tools/ folder and
  lists the verification check per artifact. Each tool does ONE thing in three
  flavors: --action create | audit | fix. Use modes: INFORM, CONSTRUCT, AUDIT, FIX.
---

# HOW_TO_CATALOG


## CHAPTER 1: PURPOSE & USE MODES


### SECTION 01-PURPOSE

WRITE INFO: this barrel indexes the 14 local how-tos of the tool. Each how-to
is a FORM (how-to-<x>.md) with its deterministic tool(s) in a tools/ folder
(tools/build-<x>.ts). The set does not depend on the legacy external how-tos.

WRITE RULE: every TOOL_ID invoked by a how-to resolves to a tool listed here;
each tool is idempotent and non-destructive; the same file does ONE thing in
three flavors — create (write if absent), audit (verify, no writes), fix
(remediate to canonical content). Each built artifact is verified by the check
tool named in the catalog table.


### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: INFORM reads to locate a how-to. CONSTRUCT runs a tool with
--action=create. AUDIT runs a tool with --action=audit (exit 0 = PASS, 1 =
FAIL). FIX runs a tool with --action=fix to remediate diverged artifacts.


## CHAPTER 2: CONTEXT — TECH & PATTERNS


### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=TYPESCRIPT, TECH=NODE (ts-node), TECH=YAML (BARREL), TECH=MARKDOWN.


### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=BARREL_RESOLUTION, ARCH_PATTERN=CHECKER_CONTRACT.


### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=REGISTRY (BARREL resolves TOOL_ID), DESIGN_PATTERN=COMMAND (each VERB is a command), DESIGN_PATTERN=STRATEGY (--action selects the flavor).


### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH, VISUAL_PATTERN=NUMBERED_SECTIONS.


## CHAPTER 3: STEPS


### SECTION 01-RESOLVE-A-TOOL

READ barrel.yaml
WRITE INFO: the TOOL_ID to its tool path
IF the TOOL_ID is registered THEN CONTINUE ELSE STOP_PIPELINE with REPORT=FAIL

### SECTION 02-CATALOG-THE-HOW-TOS

WRITE INFO: the catalog with columns area, how-to, artifact, verification check:

| Area | How-to | Construye | Verifica con (tools/) |
|---|---|---|---|
| domain | how-to-create-enums | workflow-status enum + opcional plain enum | check-string-enum, check-workflow-enum-naming |
| domain | how-to-create-entity | entidad de dominio pura | check-canonical-field-order, check-dual-status, check-static-reconstruct, check-audit-block |
| domain | how-to-create-domain-errors | 4 errores canónicos + barrel | check-error-extends-domain, check-error-naming, check-errors-barrel |
| domain | how-to-create-contracts | port + inputs + outputs + token | check-port-token, check-inputs-file, check-outputs-separated, check-contracts-structure |
| domain | how-to-create-events | eventos tipados + DOMAIN_EVENTS | check-event-prefix, check-event-constants |
| application | how-to-create-use-cases | core CRUD + lifecycle + specs | check-core-crud-set, check-lifecycle-set, check-use-case-spec |
| application | how-to-create-listener | listener con constante | check-listener-constants |
| application | how-to-create-service | application service | check-service-provider, check-no-logic-in-service |
| application | how-to-create-test | spec co-localizada | check-use-case-spec, check-repository-spec, check-controller-spec |
| interface-http | how-to-create-endpoint | controller + dtos | check-crud-controller, check-response-dto, check-endpoint-contract |
| interface-http | how-to-create-ports-adapters | repository adapter | check-repository-adapters, check-repository-spec |
| docs | how-to-document-module | MODULE.md + API.md | check-info-canonical, check-error-catalog-doc, check-declared-built |
| docs | how-to-report-audit | audit.summary.md en docs/audits/audit-<ts>/ | build-audit-summary --action=audit, check-audits-dated, check-audits-max |
| cross-cutting | how-to-create-module | scaffold del módulo | check-module-scaffold, check-declared-built |


### SECTION 03-MAP-TO-THE-ORCHESTRATOR

WRITE INFO: the cycle per artifact:

how-to/<area>/how-to-<x>/tools/build-*.ts --action=create -> artifact .ts -> tools/*/check-*.ts -> PASS/FAIL

WRITE INFO: the orchestrator nestjs-akuri-oma-module.md audits each artifact;
the how-to tool builds it (create), audits it (audit) and remediates it (fix);
the check tool it invokes verifies it. Audit how-tos are not versioned here:
the orchestrator IS the audit recipe.


### SECTION 04-USE-A-HOW-TO

WRITE INFO: the construct command of a tool:

ts-node how-to/<area>/how-to-<x>/tools/build-<x>.ts --action=create --module-dir <abs-module> --entity <kebab> [--fields <name:type,...>]

WRITE INFO: the audit and fix commands:

ts-node how-to/<area>/how-to-<x>/tools/build-<x>.ts --action=audit --module-dir <abs-module> --entity <kebab>
ts-node how-to/<area>/how-to-<x>/tools/build-<x>.ts --action=fix --module-dir <abs-module> --entity <kebab>

WRITE INFO: each form documents its fields and its deterministic tool; the
three flavors (create | audit | fix) are always invoked on the same file.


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
WRITE INFO: TE document = <path of this barrel>
WRITE INFO: TE use_mode = <USE_MODE>
WRITE INFO: TE verdict = <VERDICT>
WRITE INFO: TE result = <PASS | FAIL>
WRITE INFO: TE details = <for FAIL: the TOOL_ID and its output>
