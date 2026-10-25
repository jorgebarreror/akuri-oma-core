---
file: how-to-document-module.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: HOW_TO_DOCUMENT_MODULE
summary: >-
  en: Canonical documentation set for an Angular module. Docs are the memory of
---

# How-to: document a module

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Canonical documentation set for an Angular module. Docs are the memory of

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

WRITE INFO: en: Canonical documentation set for an Angular module. Docs are the memory of
the module: purpose, strategies, capabilities, coherence. They are
deterministically checked (structure + substance) and kept in `docs/`.

| es: Conjunto documental canónico de un módulo Angular. Los docs son la memoria
del módulo: propósito, estrategias, capacidades, coherencia.

## Context

en: Canonical mapping:
- `README.md` (module root) — one-page entry: qué es y cómo navegar.
- `docs/info/01-purpose.md` — por qué existe y qué resuelve.
- `docs/info/02-strategies.md` — decisiones y tácticas de la feature.
- `docs/info/03-capabilities.md` — capacidades del módulo (listas, chequeables).
- `docs/info/04-coherence.md` — coherencia con el resto del sistema.
- `docs/audits/` — run snapshots fechados `audit-YYYYMMDD-HHMMSS/` (max 3).

es: README + docs/info/01..04 + docs/audits fechados.

## How

en: Objective: document the module canonically.

| es: Objetivo: documentar el módulo canónicamente.

- ### CHAPTER / STEPS

#### STEP D1 — Scaffold the docs

```
INVOKE --tool ts-node how-to/docs/how-to-document-module/tools/build-docs.ts
WRITE INFO:   --module-dir <module-root> --module <name> --action create
```

en: Writes `docs/info/01-purpose.md` shell only (idempotent). The other three
documents are authored, NOT generated: they carry real decisions.

es: Escribe solo el shell de 01-purpose; el resto se redacta con decisiones
reales.

#### STEP D2 — Author the content

```
WRITE RULE: docs must be veridical — declared == built; built == declared.
WRITE INFO: 02-strategies (tácticas), 03-capabilities (chequeables),
  04-coherence (encaje global). Sin filler.
```

en: Content rules: no TODO/lorem/placeholder, every relative path referenced
must exist, every page built must be declared, and README must name module +
purpose + pages. The `09-audit-docs-content` tools enforce this.

es: Sin filler, referencias existentes, declarado == construido; verificado por
09-audit-docs-content.

#### STEP D3 — Verify

```
INVOKE --tool ts-node tools/06-audit-docs/check-info-canonical.ts docs/info
INVOKE --tool ts-node tools/06-audit-docs/check-readme.ts <module-root>
INVOKE --tool ts-node tools/09-audit-docs-content/check-no-filler.ts docs/info
INVOKE --tool ts-node tools/09-audit-docs-content/check-references-exist.ts <module-root>
INVOKE --tool ts-node tools/09-audit-docs-content/check-built-declared.ts <module-root>
INVOKE --tool ts-node tools/09-audit-docs-content/check-readme-substance.ts README.md --module=<name>
WRITE INFO: COLLECT --severity FAIL si alguna falla.
```

## Definition of done

- CHECK check-info-canonical PASS + check-readme PASS + check-no-filler PASS.
- CHECK check-references-exist PASS + check-built-declared PASS + check-readme-substance PASS.

## Finished

| es: finished — documentación canónica y verídica.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
