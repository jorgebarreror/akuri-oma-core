---
file: angular-akuri-oma-page.md
doc-type: SPEC
level: L3
area: A2
position: 1
title: ANGULAR_AKURI_OMA_PAGE
summary: >-
  Severity: `ABORT` stops the run (gate FAIL) · `CRITICAL` finding (gate FAIL) ·
category: angular-akuri-oma-page
scope: the angular-akuri-oma-page specification
---

# angular-akuri-oma-page — Orchestrator (5 STEPS + gates)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Severity: `ABORT` stops the run (gate FAIL) · `CRITICAL` finding (gate FAIL) ·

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

WRITE INFO: > File: `angular-akuri-oma-page.md` — the PAGE/LAYOUT-audit ORCHESTRATOR. It imports
> and reuses the vocabulary of `angular-akuri-oma-module.md` and adds the page-anatomy
> audit. A page is the fundamental element of the Angular module; a layout is a
> page-with-`<router-outlet>` (the only artifact allowed to render the outlet).
> Every artifact follows the layered anatomy:
> `page.ts` → `business/{state,data,models}` → `sections/` → `integrators/` →
> `i18n/` → `docs/`. Audits run in order; never skip, never reverse.
>
> The audit is split into **TWO AREAS that never merge** — a design finding never
> lowers the architecture score and vice versa; each area has its own gate:
> - **ÁREA A — FUNCIONAMIENTO Y ARQUITECTURA** (page-shape, integrator, routing,
>   sections, state-business, functional-states, spec-drift).
> - **ÁREA B — DISEÑO Y DESIGN SYSTEM** (semantic-tokens, component-usage, icons,
>   no-hardcode, dark-mode, layout-contract) — DATA-DRIVEN by the design-system
>   pseudolanguage declared in `tools/03-audit-design/ds.contract.json`.
>
> Tools (check-*.ts under `tools/`) are SINGLE-PURPOSE deterministic scripts:
> `#!/usr/bin/env ts-node`, EXIT `0=PASS, 1=FAIL, 2=usage`. Run with plain ts-node
> from the mechanism root. They resolve the ds.contract.json climbing up the tree
> from the audited page (lib/common.ts `loadDsContract`).

---

## KEYWORD SUMMARY

| Keyword | Meaning |
|---------|---------|
| `STEP <NN> <VERB> <TARGET>` | Declares an audit step. Runs in order. |
| `FOLDER tools/<grupo>/` | Tool folder that implements this step. |
| `ARGS <a> <b> …` | Inputs the step needs. |
| `CONFIRM EXISTENCE OF <path>` | Entry gate: path exists → CONTINUE, else ABORT. |
| `CONFIRM NOT EMPTY <path>` | Entry gate: path not empty → CONTINUE. |
| `CONFIRM <condition>` | Assert a condition on the audited artifacts. |
| `SET <var> = <value>` | Bind a context variable. |
| `USE TOOL tools/<grupo>/check-*.ts ARGS <pageRoot>` | Run the single-purpose tool for this check. |
| `FOR EACH <item> IN <list> DO … END` | Loop over a located list. |
| `IF OK → CONTINUE` / `IF NOT → <SEVERITY>` | Branch on tool/gate result. |
| `FEEDBACK "<message>"` | Message surfaced to the user. |
| `REPORT STEP <NN>: <VERDICT>` | Close the step. |
| `EXECUTE <command>` | Run the deterministic gate/build runner. |

Severity: `ABORT` stops the run (gate FAIL) · `CRITICAL` finding (gate FAIL) ·
`WARNING` finding · `INFO` advisory. Every step opens with a `CONFIRM EXISTENCE`
entry gate (`IF NOT → ABORT` + FEEDBACK).

### 1.1 DESIGN-SYSTEM PSEUDOLANGUAGE (`tools/03-audit-design/ds.contract.json`)

The DS is NOT audited with hardcoded regex: it is DECLARED in a pseudolanguage — a set
of COMMANDS (uppercase, variable args) mechanically backed by `ds.contract.json` — and
the `03-audit-design/check-*.ts` tools READ it at runtime to decide PASS/FAIL. Changing
the DS = edit the contract, not the scripts.

| COMANDO | ARGUMENTOS | Decide sobre | Herramienta |
|---|---|---|---|
| `USE TOKEN` | `<namespace>` = `--ds-` \| `--color-` | namespace CORRECTO | check-semantic-tokens |
| `REFUSE TOKEN` | `<namespace>` = `--oma-` | namespace PROHIBIDO (LEGACY) | check-semantic-tokens |
| `FORBID RAW COLOR` | `rgb(` \| `rgba(` \| `hsl(` \| `oklch(` | colores crudos | check-semantic-tokens |
| `USE COMPONENT` | `ds-container`(roles `page`\|`body`) \| `ds-row` \| `ds-surface` … | componente + rol canónico | check-component-usage |
| `CATALOGUE COMPONENT` | todas las etiquetas `ds-*` del catálogo | etiqueta custom fuera → WARNING | check-component-usage |
| `FORBID LAYOUT` | `<main> class` \| `<section> class` | layout manual | check-component-usage |
| `USE ICON SYSTEM` | `OmaIcon` \| `lucide` \| `icon-registry` | sistema de iconos | check-icons |
| `REFUSE ICON` | `InvIconComponent` \| `<inv-icon>` | iconos LEGACY | check-icons |
| `REQUIRE DARK OVERRIDE` | hook `:host-context([data-theme-mode="dark"])` + `color-mix()` | brand sections | check-dark-mode |
| `REQUIRE BODY CONTAINER` | `ds-container role=body` | único contenedor OBLIGATORIO | check-layout-contract |
| `HEADER MUST HAVE` | `LEFT` (título) + `RIGHT` (acciones) | header completo | check-layout-contract |

Golden rule: **any custom `<tag-with-dash>` outside `CATALOGUE COMPONENT` is a WARNING**
(uncatalogued component / selector typo).

---

## 2. STEPS

### STEP 01 — LOCATE THE PAGE/LAYOUT
```
DESCRIPCION Confirms the page (or layout) exists and is not empty under
             <modulesRoot>/<module>/pages/<page>/ (or shared/layouts/<layout>/), then reads
             its declared intent so the auditor is grounded before auditing.
FOLDER  tools/01-locate-page/
ARGS    <modulesRoot> <module> <page> [--kind=page|layout]

ACTIONS:
  1. CONFIRM EXISTENCE OF <pageRoot>/<stem>.page.ts   (kind=page)
     CONFIRM EXISTENCE OF <pageRoot>/<stem>.layout.ts (kind=layout)
     → IF OK: CONTINUE → IF NOT: ABORT  FEEDBACK "Page '<page>' not found. Aborting."
  2. CONFIRM NOT EMPTY <pageRoot>
     → IF OK: CONTINUE → IF NOT: ABORT  FEEDBACK "Page exists but is empty."
     USE TOOL tools/01-locate-page/check-locate-page.ts ARGS <pageRoot> [--kind=]
  3. SET pageRoot = <modulesRoot>/<module>/pages/<page>  (o shared/layouts/<layout>)
  4. READ <pageRoot>/<stem>.page.ts + business/state/<stem>.state.service.ts + docs/*
     → IF OK: CONTINUE (grounded) → IF NOT: WARNING "Some page files missing."
  5. REPORT STEP 01: PASS
END STEP
WRITE INFO: content
```

### STEP 02 — INVENTORY SECTIONS & CONTENT ORIGIN
```
DESCRIPCION A page exists to show CONTENT OF DIVERSE ORIGIN. After STEP 01, determine the
             SECTIONS (each section = one file under sections/) and, per section, the
             ORIGIN OF ITS CONTENT (hardcoded literal/element, DS-prefab fed/unfed,
             translatable, state-driven). This inventory feeds the next steps' coverage checks.
FOLDER  tools/02-audit-architecture/
ARGS    pageRoot module page

ACTIONS:
  1. CONFIRM EXISTENCE OF <pageRoot>/sections/  → IF NOT → ABORT (no sections to audit)
  2. FOR EACH <section> IN <pageRoot>/sections/*.section.ts DO
       CLASSIFY ORIGIN: HARDCODED-LITERAL | HARDCODED-ELEMENT | DS-PREFAB fed/unfed |
                        TRANSLATABLE|NO-i18n | STATE-DRIVEN
       REPORT SECTION <name> → <tags>
       → IF texto de usuario SIN i18n → WARNING "Determinar si admite traducción."
       → IF DS-PREFAB sin @Input alimentado → INFO "Verificar entradas."
     END FOR EACH
WRITE INFO:   3. REPORT STEP 02: PASS — inventario de N secciones + origen de contenido.
END STEP
WRITE INFO: content
```

### STEP 03 — AUDIT PAGE ARCHITECTURE — ÁREA A (funcionamiento y arquitectura)
```
DESCRIPCION Audits the orchestrator + universal integrator + wiring: standalone OnPush page
             with canonical flex host, a single universal integrator with the ds-container
             chain, wired (lazy) into the module routes, never rendering <router-outlet>
             (that is the layout's office).
FOLDER  tools/02-audit-architecture/
ARGS    pageRoot module page

ACTIONS:
  2.1 AUDIT page.ts (orchestrator)
      CONFIRM standalone · changeDetection OnPush · host 'flex flex-col flex-1 min-h-0 w-full'
             (nunca absolute inset-0) · providers StateService/DataService · pageMetadata.set
        USE TOOL tools/02-audit-architecture/check-page-shape.ts ARGS <pageRoot>
        → IF NOT: WARNING "<detail> (page-shape)."
  2.2 AUDIT integrators/ — OPTIONAL (only when the page has per-size variants)
      IF <pageRoot>/integrators/ EXISTS:
        CONFIRM each integrator selector [<stem>-<size>-integrator] · host 'flex flex-col h-full w-full' ·
                ds-container(kind=page)→body→… chain
        CONFIRM the integrator does not inject business services (only @Input/@Output)
          USE TOOL tools/02-audit-architecture/check-universal-integrator.ts ARGS <pageRoot>
          → IF NOT: WARNING "<detail> (integrator)."
      ELSE:
        INFO "No integrators/ — the orchestrator composes the sections directly (valid)."
      CONFIRM the ORCHESTRATOR does NOT render <router-outlet> (when kind=page)
      CONFIRM no useClass/useFactory mock switching
  2.3 AUDIT wiring
      CONFIRM <module>.routes.ts exists · page referenced · lazy · pageMetadata.route == module path
        USE TOOL tools/02-audit-architecture/check-routes.ts ARGS <pageRoot> --module=<module>
        → IF NOT: CRITICAL "Page '<page>' is not wired into the module routes."

  REPORT STEP 03: PASS — 0/… findings by rule
END STEP
WRITE INFO: content
```

### STEP 04 — AUDIT SECTIONS, DATA ORIGIN & BACKEND — ÁREA A
```
DESCRIPCION With sections + origin known (STEP 02), verifies DATA-ORIGIN COVERAGE: every piece of
             content the sections render is backed by a source — business/models (shape),
             business/data (api), business/state (reactive signals) — and, if the page requires
             backend, that there IS a connection path (api-sdk, no raw HtpClient) and the
             requese/response are KNOWN and TYPED (no any). Also audits functional states
             (FU-P loading/error/empty/offline + FU-S form validation) and that sections only
             inject framework.
FOLDER tools/02-audit-architecture/
ARGS    pageRoot module page

ACTIONS:
  3.1 AUDIT sections/
      CONFIRM sections/ exists with ≥ 1 section + barrel index.ts
        USE TOOL tools/02-audit-architecture/check-section-architecture.ts ARGS <pageRoot>
        → IF NOT: WARNING "sections/ missing or lacks barrel index.ts."
      FOR EACH <section> IN sections DO
        CONFIRM the section injectes only framework (FormBuilder, Router, TranslocoService)
          → IF NOT: WARNING "Section '<section>' injects business services."
      END FOR EACH
WRITE INFO:       CONFIRM every selector used in the template has its file in sections/ (no orphans)
  3.2 AUDIT business/
      CONFIRM business/state/<page>.state.service.ts exists
      CONFIRM business/data/<page>.data.service.ts exists (api-sdk, no raw HttpClient)
      CONFIRM mock is INTERNAL (effect()+isMockData()+untracked()), no MockStateService, no useClass
        → IF NOT: CRITICAL "Deprecated external mock-switch or reactive infinite loop."
      CONFIRM state exposes reactive signals (isLoading/error/data)
        USE TOOL tools/02-audit-architecture/check-state-business.ts ARGS <pageRoot>
        → IF NOT: WARNING "<detail> (state-business)."
  3.3 AUDIT functional states (FU-P then FU-S)
      CONFIRM FU-P: loading indicator, error signal (`error: => set(...)`), empty/offline, controlled navigation
WRITE INFO:       IF the page has a form →
        CONFIRM FU-S: per-field validation, submit disabled while loading/offline
        USE TOOL tools/02-audit-architecture/check-functional-states.ts ARGS <pageRoot>
        → IF NOT: WARNING "Page lacks a loading/error state or unguarded submit."
  3.4 AUDIT content origin coverage (STEP 02 inventory vs. business coverage)
        USE TOOL tools/02-audit-architecture/check-section-content-origin.ts ARGS <pageRoot>
        → IF NOT: WARNING "<detail> (content-origin)."

  REPORT STEP 04: PASS
END STEP
WRITE INFO: content
```

### STEP 05 — AUDIT SPEC DRIFT — ÁREA A (declarado = construido)
```
DESCRIPCION Audits that what the page DECLARES (pageMetadata.set({...})) is what is BUILT:
             declared subSections/fields/dataModels resolve in the real code (section files,
             literal token / stem / i18n key, business models).
FOLDER  tools/02-audit-architecture/
ARGS    pageRoot module page

ACTIONS:
  4.1 CONFIRM pageMetadata.set({...}) present
        → IF NOT: INFO "No pageMetadata descriptor — cannot verify declared=built."
  4.2 CONFIRM every declared subSection resolves to a <page>-<id>.section.ts file
        → IF NOT: WARNING "Declared subSection '<id>' has no section file."
  4.3 CONFIRM each declared field resolves to a literal token, a stem, or an i18n key
        → IF NOT: WARNING "Declared field '<field>' has no reference (literal/stem/i18n key)."
  4.4 CONFIRM each declared dataModel appears in business/models
        → IF NOT: WARNING "Declared dataModel '<model>' not present in business/."
  4.5 CONFIRM every real section file is declared (no undocumented sections)
        → IF NOT: INFO "Section '<section>' exists but is not declared in pageMetadata."
        USE TOOL tools/02-audit-architecture/check-spec-drift.ts ARGS <pageRoot>
        → IF NOT: WARNING "<detail> (spec-drift, decl=='build')."

  REPORT STEP 05: PASS
END STEP
WRITE INFO: content
```

### STEP 06 — AUDIT DESIGN SYSTEM — ÁREA B (diseño) vía ds.contract.json
```
DESCRIPCION Audits the page's DESIGN SYSTEM usage against ds.contract.json (the
             DESIGN-SYSTEM PSEUDOLANGUAGE): semantic tokens, component catalogue, icon
             system, no hardcoded styles, dark-mode, layout contract. Every tool reads the
             contract at runtime via lib/common.ts loadDsContract().
FOLDER  tools/03-audit-design/   (contrato: ds.contract.json)
ARGS    pageRoot module page

ACTIONS:
  5.1 AUDIT semantic tokens
      CONFIRM styling via var(--ds-*) / var(--color-*) / color-mix() ONLY; NO var(--oma-*);
      NO raw hex/rgb/hsl salvo exenciones (tokens.*)
        USE TOOL tools/03-audit-design/check-semantic-tokens.ts ARGS <pageRoot>
        → IF NOT: WARNING "Raw visual value or legacy --oma-* token used (tokens)."
  5.2 AUDIT DS component usage
      CONFIRM ds-container role=page → role=body → ds-row/ds-surface (components.container)
      CONFIRM EVERY custom element <tag-with-dash> IS in componentCatalogue (ds-*)
             — outside is deriva/typo
      CONFIRM no manual <main>/<section class> layout (forbiddenManualLayout)
        USE TOOL tools/03-audit-design/check-component-usage.ts ARGS <pageRoot>
        → IF NOT: CRITICAL "Missing ds-container(role) or manual <main> or uncatalogued component."
      CONFIRM feedback banners (ds-error-banner/ds-notification-banner) on form pages
        → IF NOT: INFO "Form page without a DS feedback banner."
  5.3 AUDIT icons
      CONFIRM icons from allowedSystem, NOT InvIconComponent/<inv-icon> (forbiddenLegacy = CRITICAL)
      CONFIRM no inline SVGs (except brand logo)
        USE TOOL tools/03-audit-design/check-icons.ts ARGS <pageRoot>
        → IF NOT: CRITICAL "Legacy icon component used (InvIconComponent/inv-icon)."
  5.4 AUDIT no-hardcode
      CONFIRM no inline style="…", no <style> block, no styles: [] in components
        USE TOOL tools/03-audit-design/check-no-hardcode.ts ARGS <pageRoot>
        → IF NOT: CRITICAL "Hardcoded inline color found."
  5.5 AUDIT dark-mode
      CONFIRM brand surfaces (--color-primary inline) have dark override (themeHook + color-mix());
      surfaces use scoped surfaceTokens
        USE TOOL tools/03-audit-design/check-dark-mode.ts ARGS <pageRoot>
        → IF NOT: WARNING "Surface does not adapt to dark mode."
  5.6 AUDIT layout contract
      CONFIRM body container present (the only mandatory container) — layoutContract.bodyContainerRequired
WRITE INFO:       IF header exists → CONFIRM header COMPLETE (left=título + right=acciones)
        USE TOOL tools/03-audit-design/check-layout-contract.ts ARGS <pageRoot>
        → IF NOT: CRITICAL "No body container — the only mandatory container."

  REPORT STEP 06: PASS
END STEP
WRITE INFO: content
```

### STEP 07 — RUN FINAL GATE (both areas, independently)
```
DESCRIPCION Runs the deterministic gate runner for the page across BOTH areas and requires
             0 critical / 0 warning in each.
FOLDER  tools/04-run-gate/   (runner: run-page.ts, compile with tsc)
ARGS    pageRoot module page kind

ACTIONS:
  1. CONFIRM EXISTENCE OF tools/dist/04-run-gate/run-page.js (compiled)
     → IF NOT → ABORT  FEEDBACK "Compiled gate run-page.js not found. Run tsc -p tools/tsconfig.json."
  2. EXECUTE node tools/dist/04-run-gate/run-page.js --root=<modulesRoot> --page=<page> --domain=structure [--kind=page]
  3. EXECUTE node tools/dist/04-run-gate/run-page.js --root=<modulesRoot> --page=<page> --domain=design [--kind=page]
  4. CONFIRM ÁREA A result = 0 critical · 0 warning → IF NOT → ABORT
     FEEDBACK "ÁREA A (funcionamiento y arquitectura) gate FAIL: <n> critical, <n> warning. Remediate and re-run from STEP 01."
  5. CONFIRM ÁREA B result = 0 critical · 0 warning → IF NOT → ABORT
     FEEDBACK "ÁREA B (diseño) gate FAIL: <n> critical, <n> warning. Remediate and re-run from STEP 01."
  6. REPORT STEP 07: PASS — both areas compliant
END STEP
WRITE INFO: content
```

### STEP 08 — RUN BUILD (frontend verification)
```
DESCRIPCION Runs the deterministic Angular build and requires 0 errors (the audit engine
             lives in tools/ and is excluded from the app tsconfig).
FOLDER  tools/05-run-build/
ARGS    <platform> [--project=<angular-project>]

ACTIONS:
  1. CONFIRM ng at <platform>/node_modules/.bin/ng → IF NOT → ABORT
  2. EXECUTE ng build <project> --delete-output-path
  3. CONFIRM result = 0 errors → IF NOT → ABORT  FEEDBACK "Build FAIL (errors)."
  4. REPORT STEP 08: PASS — build green
END STEP
WRITE INFO: content
```

### STEP 09 — REPORT (snapshot + ledger)
```
DESCRIPCION Materializes the audit as immutable evidence: dated snapshot audit-YYYYMMDD-HHMMSS/
             under <pageRoot>/docs/audits/ (00-summary.md in the orchestrator language +
             gate JSON) and the page ledger AUDIT-STATUS.md.
FOLDER  tools/06-report/
ARGS    pageRoot module page kind

ACTIONS:
  1. CONFIRM EXISTENCE OF <pageRoot>/docs/audits/ → IF NOT → ABORT
  2. SET snapshotName = audit-<YYYYMMDD-HHMMSS> (UTC)
  3. CREATE DIRECTORY <pageRoot>/docs/audits/<snapshotName>/
  4. WRITE <snapshotName>/00-summary.md — immutable evidence of THIS run (header, gate verdict
     per AREA, step verdicts in the orchestrator language, findings table, evidence).
  5. EXECUTE node tools/dist/04-run-gate/run-page.js --root=<modulesRoot> --page=<page> --domain=both > <snapshotName>/run-page-report.txt
  6. VERIFY via check-audit-summary.ts ARGS <pageRoot>/..
     USE TOOL tools/06-report/check-audit-summary.ts ARGS <pageRoot>
     → IF NOT: FAIL "Latest run folder missing 00-summary.md or incomplete (STEPS 01-09)."
  7. WRITE AUDIT-STATUS.md ledger (table per STEP + gates A/B; history section; state ∈ PENDING/ACTIVE/FIX/APPROVED/BLOCKED)
  8. ARCHIVE: if > 3 dated run folders (rule audit-immutability), move OLDEST into
     <pageRoot>/_archive/legacy-audit-archive/ — docs/audits/ keeps at most 3.
  9. REPORT STEP 09: PASS
END STEP
WRITE INFO: content
```

---

## 3. EXECUTION FLOW

```
STEP 01 LOCATE ──► STEP 02 INVENTORY SECTIONS & CONTENT ORIGIN
   ──► STEP 03 AUDIT PAGE ARCHITECTURE (ÁREA A) ──► STEP 04 AUDIT SECTIONS, DATA ORIGIN & BACKEND (ÁREA A)
   ──► STEP 05 AUDIT SPEC DRIFT (ÁREA A) ──► STEP 06 AUDIT DESIGN SYSTEM (ÁREA B, vía ds.contract.json)
   ──► STEP 07 RUN FINAL GATE (ÁREA A + ÁREA B) ──► STEP 08 RUN BUILD
   ──► STEP 09 REPORT (snapshot + ledger)
```

- Any `ABORT` stops the run immediately with step + FEEDBACK.
- `CRITICAL`/`WARNING` findings are collected per step; the run continues only to collect the full picture.
- The page is APPROVED only when STEP 07 PASSES (both areas) AND STEP 08 PASSES.
- STEP 09 RUNS REGARDLESS of the gate verdict (immutable evidence of every run).
- Fix pipeline: remediate findings and re-run from STEP 01 (never skip).
- **The two areas never merge** — each has its own gate and snapshot verdict.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
