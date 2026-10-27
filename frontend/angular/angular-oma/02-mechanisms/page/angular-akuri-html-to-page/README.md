---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: README
summary: >-
  en: Deterministic mechanism that turns an input **HTML/CSS/JS page** into a canonical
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

- **Entrada**: una página `html + css + js` (archivo o carpeta) — el **diseño preliminar**.
- **Anclas obligatorias** (las indica el usuario): el **módulo** destino y la ruta del
  **design system**. La ruta del **api-sdk** es la ancla de la **fase 4** (opcional en 1–3).
- **Salida**: `<moduleRoot>/pages/<page>/` con la anatomía canónica + `docs/proposal/`
  (plan + propuesta) + `docs/originals/` (la entrada, en `.txt`).

## Protocolo — 4 fases, 3 rutas de entrada

WRITE RULE: la única diferencia entre rutas es **cuál es el punto de partida** (un
diseño, el api-sdk o una página ya construida). Las fases 1–2 cambian; las fases 3 y 4
son idénticas y **convergen en el mismo artefacto** (la página Akuri-OMA canónica).

| Fase | design-first — SÍ hay diseño preliminar (HTML) | business-logic-first — NO hay diseño preliminar | existing-page — YA existe una página Angular |
|---|---|---|---|
| 1 | `1-analyze-html` — analizar el diseño preliminar | `1-inventory-api-sdk` — inventariar api-sdk / backend / BD | `1-analyze-source` — analizar la página existente y **registrar sus elementos clave** |
| 2 | `2-convert-mock` — modelos propuestos + mock | `2-propose-design` — diseñar sobre datos que existen | `2-normalize` — reordenar al esqueleto OMA **sin perder** markup, bindings ni `business/` |
| 3 | `3-adjust-design` — ajustes manuales del diseño (SOLO `--action=audit` después) | igual | igual |
| 4 | `4-wire-logic` — data real + conexión al api-sdk | igual | igual |

El plan registra `protocol{route,phase,phases}` y `check-proposal` lo valida.

WRITE RULE (existing-page): la **fuente de verdad** es la página entrante. Se guarda el
snapshot `docs/source/original.page.ts.txt` + su markup en `docs/source/sections/*.html`
y el builder **reemite ese markup verbatim** dentro de las secciones (el integrador es la
plantilla original con cada bloque cambiado por su slot). `business/` e `i18n/` de la
página **se conservan tal cual**; `check-normalize` comprueba que no se pierde ningún
texto, handler, `state.*`, id ni clase de área.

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

- **Orchestrator**: `angular-akuri-html-to-page.md` — las **4 fases** (3 rutas de entrada)
  que anclan agentes.
- **Tools** (`tools/`, EXIT 0/1/2, `barrel.yaml`):
  - `01-locate-input/check-input` — **HARD ENTRY** de las fases 1–2: HTML + módulo + design
    system (`--api-sdk` es la ancla de la fase 4; si falta, sólo WARN).
  - `02-audit-proposal/check-proposal` — el plan es el contrato (DS, datos, i18n).
  - `03-run-gate/run-html-to-page` — **delega** en `angular-akuri-oma-page` (A+B).
  - `04-report/check-run-summary` + `prune-runs`.
  - `05-audit-normalize/check-normalize` — gate de la ruta `existing-page`: los elementos
    clave del inventario (textos, handlers, `state.*`, ids, negocio, clases de área)
    siguen presentes en la salida y ningún arranca con `@else` huérfano.
- **Builders** (`how-to/`, `--action create|audit|fix`):
  - `cross-cutting/how-to-html-to-page/tools/analyze-html.ts` — analiza y emite el plan.
  - `cross-cutting/how-to-html-to-page/tools/analyze-source.ts` — ruta `existing-page`
    (fase 1): snapshot + split del markup + inventario de elementos clave.
  - `cross-cutting/how-to-html-to-page/tools/build-html-page.ts` — genera la página.
  - `docs/how-to-report-run/tools/build-run-summary.ts` — snapshot del run.
- **Libs**: `how-to/lib/analyze.ts` (HTML→plan), `how-to/lib/source.ts` (página Angular →
  markup preservado, inventario, miembros de clase), `how-to/lib/tsgen.ts` (helpers).

## Flujo (resumen)

WRITE RULE: cada fase termina con su verificación; la fase 3 sólo admite `--action=audit`.

1. **FASE 1** HARD ENTRY + ANALYZE: `check-input` → `analyze-html` (o `analyze-source`,
   en la ruta existing-page) → `check-proposal` (`protocol.phase = 1`). El diseño
   preliminar, el inventario api-sdk o la página existente se convierte en el plan +
   el inventario de elementos clave.
2. **FASE 2** BUILD: `build-html-page --action=create` + wire de rutas
   (`protocol.phase = 2`) → `check-proposal` (+ `check-normalize` en existing-page).
   Página con modelos propuestos + mock.
3. **FASE 3** AJUSTES MANUALES del diseño: edición a mano; los builders SOLO con
   `--action=audit`. El **gate** `run-html-to-page` → `angular-akuri-oma-page` A+B
   (0 FAIL / 0 WARN) aprueba el diseño.
4. **FASE 4** LÓGICA: `business/data` → `useMock = false` + endpoint del api-sdk; repetir
   `check-proposal` + gate. El modelo tipado es el contrato: state y secciones no cambian.

**Cierre**: `build-run-summary` + `check-run-summary` + `prune-runs`.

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
