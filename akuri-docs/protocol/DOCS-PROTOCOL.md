# DOCS-PROTOCOL — documentación uniforme, verificable y presentable

Este protocolo define cómo se crea, mantiene, valida y publica la documentación
de un proyecto. Aplica a manuales de usuario, manuales técnicos, guías de
operación y cualquier documento que se entregue como artefacto.

## Principio

**Una fuente, tres salidas.**

```
Markdown (fuente única) → PDF oficial
                       → portal web
                       → ruta pública en la aplicación
```

Ninguna salida se edita a mano. Si el PDF o el portal no coinciden con el
Markdown, el gate falla.

## Estados de una edición

```
BORRADOR → REVISION → PUBLICADA → CONGELADA
```

| Estado | Significado | Acciones permitidas |
|---|---|---|
| `BORRADOR` | contenido incompleto | editar libremente |
| `REVISION` | contenido completo, pendiente de revisión | corregir, no ampliar alcance |
| `PUBLICADA` | entregada con una versión de la app | corregir erratas; cambio funcional abre edición nueva |
| `CONGELADA` | edición histórica | inmutable; se mueve a `archive/` |

## Reglas duras

1. `latest/` contiene **una sola edición por manual**: la vigente.
2. Un **cambio funcional** regenera el manual completo y abre edición nueva.
3. Una **errata** se corrige en `latest/` y se registra en el `CHANGELOG`.
4. Los **deltas** por versión viven en `updates/` y no sustituyen al manual.
5. Una edición **publicada** no se reescribe: se corrige o se archiva.
6. Las capturas registran edición, versión de app, commit, fecha, perfil y ruta.
7. El PDF se genera desde `md/` con el comando declarado en el contrato.
8. El portal se genera desde el mismo Markdown, sin contenido paralelo.
9. Los secretos y datos personales se redactan antes de publicar.
10. Nada se declara “documentación lista” si el gate no está en PASS.

## Contrato: `docs.config.json`

Campos obligatorios:

| Campo | Uso |
|---|---|
| `project` | nombre del proyecto |
| `appVersion` | ruta al `package.json` u origen de la versión |
| `manuals` | mapa de manuales |
| `manuals.<id>.edition` | edición del manual |
| `manuals.<id>.app` | versión de app documentada |
| `manuals.<id>.root` | raíz del manual |
| `manuals.<id>.source` | directorio de capítulos Markdown |
| `manuals.<id>.pdf` | PDF publicado |
| `manuals.<id>.build` | comando que genera el PDF |
| `versions` | matriz de versiones |
| `updates` / `archive` | deltas y ediciones congeladas |

Campos opcionales: `assets`, `captures`, `presentation`, `ledger`, `manifest`,
`assertions`.

## Gate determinista

`check-docs.py` ejecuta:

| Código | Comprobación | Severidad |
|---|---|---|
| D01 | contrato válido y rutas existentes | FAIL |
| D02 | README, VERSION y CHANGELOG por manual | FAIL |
| D03 | edición/app coherentes con el `package.json` y `VERSIONS.md` | FAIL |
| D04 | índice ↔ capítulos sin huérfanos | FAIL |
| D05 | numeración contigua y sin duplicados | FAIL |
| D06 | imágenes referenciadas existen | FAIL (no usadas: WARN) |
| D07 | enlaces internos resuelven | FAIL |
| D08 | sin marcadores `TODO`/`TBD`/`CAMBIA` | FAIL |
| D09 | PDF existe y no está obsoleto frente a la fuente | FAIL |
| D10 | capturas corresponden a la edición y sus archivos existen | FAIL/WARN |
| D11 | `archive/` inmutable según ledger | FAIL |
| D12 | sin secretos evidentes | WARN |
| D13 | el build de PDF termina en 0 (`--build`) | FAIL |
| D14 | aserciones declaradas sobre el código | FAIL |

Salidas: `0 PASS`, `1 FAIL`, `2 BLOCKED`. `--json` para CI.

## Build

`build-docs.py`:

1. Ejecuta el comando `build` de cada manual (PDF).
2. Calcula y guarda `manuals/.docs-manifest.json` con hashes de fuente y PDF.
3. Genera el portal con MkDocs (`mkdocs` o `uvx --from mkdocs-material mkdocs`).
4. Opcionalmente copia el PDF a la ruta pública de la app (`--publish-app`).
5. Opcionalmente escribe el ledger de `archive/` (`--write-ledger`).

## Presentación

| Salida | Uso | Artefacto |
|---|---|---|
| PDF | entrega formal, firma, archivo | `latest/<manual>/pdf/` |
| Portal | consulta, búsqueda, versiones | `site-docs/` (MkDocs) |
| Ruta pública | usuario final dentro de la app | `/manual` y `/documentacion` |

El portal y la ruta pública **no duplican contenido**: consumen el Markdown o el
PDF generado.

## Cierre

```bash
python3 tools/check-docs.py --repo . --build
python3 tools/check-docs.py --repo . --write-ledger
python3 tools/build-docs.py --repo . --publish-app
```

Un cierre válido requiere `PASS`, manifiesto actualizado y ledger de archivo
consistente. El commit incluye contrato, contenido, manifiesto y ledger.
