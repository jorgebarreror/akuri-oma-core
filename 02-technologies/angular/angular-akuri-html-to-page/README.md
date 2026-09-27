---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: README
summary: en: Deterministic mechanism that turns an input **HTML/CSS/JS page** into a canonical
---

# angular-akuri-html-to-page

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Deterministic mechanism that turns an input **HTML/CSS/JS page** into a canonical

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

WRITE INFO: en: Deterministic mechanism that turns an input **HTML/CSS/JS page** into a canonical
**Akuri-OMA Angular page**. It first emits a **proposal** (the integration plan), then
builds the page — orchestrator + universal integrator + dumb sections + business
(state/data/models) — using the **design system** and exposing **local mock data
switchable to the api-sdk**. The page verdict is delegated to the sibling mechanism
`angular-akuri-oma-page` (ÁREA A structure + ÁREA B design).

| es: Mecanismo determinista que convierte una **página HTML/CSS/JS** en una **página
Angular Akuri-OMA** canónica. Primero emite una **propuesta** (plan de integración) y
luego construye la página (orquestador + integrator + secciones + business con state/
data/models), usando el **design system** y con **data mock local conmutable al api-sdk**.
El veredicto lo da `angular-akuri-oma-page` (ÁREA A + ÁREA B).

## Entrada / salida

- **Entrada**: una página `html + css + js` (archivo o carpeta).
- **Anclas obligatorias** (las indica el usuario): el **módulo** destino, la ruta del
  **design system** y la ruta del **api-sdk**.
- **Salida**: `<moduleRoot>/pages/<page>/` con la anatomía canónica + `docs/proposal/`
  (plan + propuesta) + `docs/originals/` (la entrada, en `.txt`).

```
<pagina>/
  <pagina>.page.ts                              orquestador (OnPush, providers, pageMetadata)
  integrators/<pagina>.universal.integrator.ts  cadena ds-container page→container→row→section
  sections/<pagina>-<id>.section.ts (+ index.ts) secciones tontas sobre el state
  business/state/<pagina>.state.service.ts       signals isLoading/error/isEmpty/data
  business/data/<pagina>.data.service.ts         mock local ⇄ api-sdk (useMock)
  business/models/<pagina>.model.ts              modelos tipados
  i18n/<pagina>.i18n.json                        textos extraídos del HTML
  docs/{info,proposal,originals,audits,reports}/
```

## Roles

- **Orchestrator**: `angular-akuri-html-to-page.md` — 6 STEPS que anclan agentes.
- **Tools** (`tools/`, EXIT 0/1/2, `barrel.yaml`):
  - `01-locate-input/check-input` — **HARD ENTRY**: HTML + módulo + design system + api-sdk.
  - `02-audit-proposal/check-proposal` — el plan es el contrato (DS, datos, i18n).
  - `03-run-gate/run-html-to-page` — **delega** en `angular-akuri-oma-page` (A+B).
  - `04-report/check-run-summary` + `prune-runs`.
- **Builders** (`how-to/`, `--action create|audit|fix`):
  - `cross-cutting/how-to-html-to-page/tools/analyze-html.ts` — analiza y emite el plan.
  - `cross-cutting/how-to-html-to-page/tools/build-html-page.ts` — genera la página.
  - `docs/how-to-report-run/tools/build-run-summary.ts` — snapshot del run.
- **Libs**: `how-to/lib/analyze.ts` (HTML→plan), `how-to/lib/tsgen.ts` (helpers).

## Flujo (resumen)

1. **STEP 01** HARD ENTRY: `check-input`.
2. **STEP 02** ANALYZE + PROPOSAL: `analyze-html` → `docs/proposal/integration.plan.json`.
3. **STEP 03** CHECK PROPOSAL: `check-proposal`.
4. **STEP 04** BUILD: `build-html-page` (create|audit|fix) + wire de rutas.
5. **STEP 05** GATE: `run-html-to-page` → `angular-akuri-oma-page` A+B (0 FAIL/0 WARN).
6. **STEP 06** REPORT: `build-run-summary` + `check-run-summary` + `prune-runs`.

## Verify

en: the conversion is PASS only when the proposal is clean AND the delegated gate
(`angular-akuri-oma-page`) reports ÁREA A + ÁREA B `PASS — FAILs=0, WARNs=0`.

| es: la conversión es PASS solo si la propuesta está limpia y el gate delegado A+B queda 0/0.

## Verified by

`ts-node` smoke of every tool on a fixture (`fixtures/`): HTML→página generada y gate
delegado PASS en ambas áreas.

---

en: Akuri-OMA · technologies/angular/angular-akuri-html-to-page
es: Akuri-OMA · tecnologías/angular/mecanismo HTML→página.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
