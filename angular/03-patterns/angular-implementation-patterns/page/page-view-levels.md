---
file: page-view-levels.md
doc-type: PATTERN
level: L3
area: A2
position: 5
title: PAGE_VIEW_LEVELS
summary: The view-complexity levels (VL1–VL4) of an Akuri-OMA page — how a page is split
  into files by the composition it needs. The structural norm is always at least the
  minimal spine; sections are dumb (inputs); page logic is UX logic; the level is declared.
category: page
---

# PAGE_VIEW_LEVELS — how a page grows in files

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: how a page is expressed in files according to the composition it needs.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular (the norm is OMA-wide).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=NESTED_CONTAINERS (see `page-composition`).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > Level L3 · Governs the VIEW complexity (experience), not the data logic · Type: levels

> **La complejidad de la VISTA la determina lo que la página exige. Si se expresa en
> pocas líneas, un archivo basta; si crece, se separa en secciones; si necesita trato
> por tamaño, aparecen los integradores.**

This is the **visual-experience** axis (VL). It is independent of the functional axis (FL):
the content is governed by the logic resolved in `business/` — the view only decides how it
is experienced.

> **El ORQUESTADOR hace el trabajo del (antiguo) integrador universal.** No existe un
> integrador universal obligatorio: el `page.ts` es el *composition root*. El integrador
> (plural) solo aparece para **variantes por tamaño** (VL3) o cuando el orquestador
> acumularía demasiadas líneas.

| VL | Experiencia | Estructura de archivos |
|---|---|---|
| **VL1** | **un solo archivo** — pocas líneas (p. ej. “Welcome” + una foto) | `pages/<page>/<page>.page.ts` (plantilla inline) · **asociado a una ruta** · importa el estado (la lógica) y ya. Sin `sections/` ni `integrators/` |
| **VL2** | **secciones separadas** — hero + form + uploader + … | `pages/<page>/<page>.page.ts` (**orquestador**) + `sections/<page>-<id>.section.ts` (una por sección) + `sections/index.ts`. El orquestador **importa la lógica y pasa el dato a cada sección por `@Input`**, y dispone dónde va cada una |
| **VL3** | **trato por tamaño** (desktop/tablet/mobile) | añade `integrators/<page>-<size>.integrator.ts` (filtra/ajusta secciones por tamaño). El orquestador **muestra integradores** unidos al **detector de tamaño** (no las secciones directamente) |
| **VL4** | **composición dirigida por config/data** | un **dispatcher** (`section-outlet`) o composición guiada por datos; mismos `page`/`sections`/`integrators` |

## Invariants (MUST)

1. **Estructura mínima siempre**: toda página respeta al menos la espina mínima
   `page → body → section` (VL1 incluido). “Una sola sección” no es “sin contenedores”.
2. **El orquestador es el composition root**: hace el trabajo del integrador universal;
   NO hay un integrador universal obligatorio. El integrador (plural) es solo para
   variantes por tamaño (VL3) o para no acumular líneas.
3. **Ruta obligatoria**: una página es válida solo si está asociada a una ruta.
4. **Secciones tontas**: la sección recibe su dato por `@Input` del orquestador; nunca
   inyecta el estado, nunca carga datos, nunca muta señales. Interacción = `@Output` →
   orquestador → acción de estado.
5. **Lógica de página = lógica de experiencia (UX)**, nunca lógica de negocio: la regla
   de negocio vive en el backend; la lógica que aparece en la vista es de experiencia.
6. **El nivel se DECLARA, no se infiere** (declare-don't-infer): `ui.viewLevel` en el
   descriptor. La norma estructural mínima aplica a todos los niveles.
7. **La ruta y el layout son del módulo**; VL describe solo lo de dentro del page container.

## Enforced by

`page-container-single`, `container-kind-declared`, `area-role-named` (structure, all VL) ·
`page-descriptor-declared` (the declared level). Level-specific minimums are stated here
until a level gate is authored.

## Out of scope / limits

- The **functional** complexity (FL) is `page-model` / `logic-layer`, not here.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the levels hold when the page's declared `viewLevel` matches its file
composition and the structural minimums are respected.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
