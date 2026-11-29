---
name: akuri-docs
description: >-
  Create, maintain, validate and present project documentation with one uniform mechanism.
  Use when the navigator asks to create or update a manual (user, technical or operations), to
  publish documentation, to check whether docs are stale, to add a version delta, or to set up
  documentation for a new project. Enforces a single Markdown source, editions and frozen
  archives, a deterministic gate (check-docs.py) and generated outputs: PDF, MkDocs portal and
  the in-app public route. The agent edits content and runs tools; the gate decides PASS/FAIL.
triggers:
  - documentación
  - documentacion
  - manual
  - manual de usuario
  - manual técnico
  - manual tecnico
  - docs
  - portal de documentación
  - publicar manual
  - actualizar manual
  - akuri-docs
license: MIT
metadata:
  origin: akuri-oma
  adapted-from: manuals/latest de un proyecto real
  opencode/autoinvoke: "false"
---

# akuri-docs — una fuente, gate determinista, tres salidas

El agente redacta y ejecuta; el gate decide. Nunca declares documentación lista
sin `check-docs.py` en `PASS`.

Protocolo completo: `protocol/DOCS-PROTOCOL.md`.

## Precondiciones

1. Existe `docs.config.json` en la raíz del repo. Si no existe, propón
   `scaffold.py` y espera confirmación.
2. Sabes si el trabajo es **contenido nuevo**, **actualización funcional** o
   **errata**. Si no lo sabes, pregunta antes de tocar la estructura.
3. Para actualizar contenido, la fuente de verdad es el **código y la
   configuración**, no la documentación anterior.

## Decisión rápida

| Situación | Acción |
|---|---|
| Proyecto sin documentación | `scaffold.py` |
| Pantalla, rol, endpoint, variable o tabla nueva | actualizar capítulos + regenerar PDF + subir edición si cambia alcance |
| Dato incorrecto sin cambio funcional | errata en `latest/` + `CHANGELOG` |
| Documentar solo el cambio de una release | `updates/actualizacion-<versión>/` |
| Edición anterior | `archive/`, nunca editar |
| “¿Está lista la documentación?” | `check-docs.py --build` |

## Procedimiento

1. **Leer el contrato** `docs.config.json` y `manuals/VERSIONS.md`.
2. **Localizar el impacto**: qué manuales, capítulos y artefactos cambian.
3. **Editar solo Markdown** (`md/`) y metadatos (`VERSION`, `CHANGELOG`). No
   editar PDF ni portal a mano.
4. **Capturas** (si cambian pantallas): seguir `manuals/<manual>/scripts/capture.mjs`
   y actualizar `capture-report.json` con edición, app, commit, fecha y perfiles.
5. **Regenerar**:
   ```bash
   python3 <capability>/tools/build-docs.py --repo .
   ```
6. **Validar**:
   ```bash
   python3 <capability>/tools/check-docs.py --repo . --build
   ```
7. Si el gate falla, corrige la causa; no relajes la comprobación.
8. **Publicar**: copiar el PDF a la ruta de la app si el proyecto lo declara
   (`--publish-app`) y actualizar `VERSIONS.md`.
9. Cuando una edición se congela, moverla a `archive/` y escribir el ledger:
   ```bash
   python3 <capability>/tools/check-docs.py --repo . --write-ledger
   ```

## Reglas de contenido

- Describe **lo que el sistema hace hoy**, verificado contra el código.
- Cada afirmación técnica debe poder rastrearse a un archivo, ruta, tabla o
  variable del repositorio.
- Si el código y el documento difieren, o corriges el documento o registras el
  desfase en `README.md` → «Desfases conocidos». No lo dejes implícito.
- Una captura nueva reemplaza a la anterior; las históricas se archivan.
- Redacta secretos, tokens y datos personales. Nunca los escribas en el manual.
- Español para el contenido; nombres de archivos, tablas y roles tal como están
  en el código.

## Prohibido

- Editar un PDF o el HTML del portal como fuente.
- Duplicar contenido entre manual y portal.
- Declarar PASS sin ejecutar el gate.
- Meter binarios pesados sin política (usa artefacto de release si el repo crece).
- Reescribir `archive/`.
- Publicar credenciales o datos reales de personas.

## Reporte

```
DOCS: <manuales y capítulos tocados>
EDITION: <edición anterior → nueva | sin cambio>
CAPTURES: <n nuevas | no aplica>
BUILD: <comando y resultado>
GATE: PASS | FAIL (D01–D14)
PORTAL: <ruta generada>
PUBLIC: <pdf y ruta /manual>
ARCHIVE/LEDGER: <actualizado | no aplica>
FINDINGS: <lista o ninguna>
```
