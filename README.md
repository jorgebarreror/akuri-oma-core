# akuri-oma-core — producto distribuible

El motor de Akuri-OMA con sus directivas (A1), la biblioteca de packs y las
capabilities. **No contiene ningún proyecto concreto**: la implementación es un
aspecto separado.

## Qué incluye

| Componente | Ruta | Qué es |
|---|---|---|
| Directivas | `oma/system/` | A1: el corpus normativo que gobierna |
| Registro | `oma/specifications/` | herramientas del motor + contrato del registro |
| Packs | `oma/packs/` | biblioteca de conocimiento + `PACK-CONTRACT.md` |
| Motor | `oma/mcp/` | punto de acceso MCP; descubre, compone y valida |
| Lenguajes | `oma/languages/adl`, `oma/languages/pseudocode` | los lenguajes que el motor ejecuta |
| Capabilities | `oma/capabilities/` | plugins: contratos, `plugin.mjs`, `PROVENANCE.md` |

El mecanismo de packs y capabilities va versionado con ellos: el contrato
(`PACK-CONTRACT.md`), el catálogo generado (`packs.yaml`), los generadores y
gates (`oma/packs/tools/`), y el contrato de alta de capabilities
(`oma/capabilities/README.md`).

## Qué NO incluye

- `projects.yaml` con proyectos reales (se entrega `projects.example.yaml` y un esquema).
- `local/local.yaml` (datos por máquina).
- Repositorios de cliente y sus `.akuri/`.
- `work/` (handovers y tareas), `brain/`, `studio/`, `akuri-harness/`.
- `dist/`, monorepos aplanados, zips o `.venv` (generado, nunca fuente).

## Instalación

    pip install .        # o: uv pip install .
    akuri-oma-core

`AKURI_ROOT` se detecta desde el paquete instalado; se puede forzar con la
variable de entorno. `./install.sh` sigue disponible para un venv local sin
instalar el paquete.

El registro de proyectos es del despliegue. Copia
`oma/specifications/03-projects/projects.example.yaml` a
`oma/specifications/03-projects/projects.yaml` y declara los tuyos. Sin registro,
el motor arranca con las raíces fijas y ningún A3.

## Gates

    python3 tooling/check-product.py
    python3 tooling/check-layout.py
    python3 oma/mcp/tools/check-decoupling.py --self-test
    python3 oma/mcp/tools/check-decoupling.py
    python3 oma/packs/tools/check-packs.py

`check-product.py` falla si el producto contiene datos de instancia, artefactos
generados o rutas de cliente.

## Licencia

Apache-2.0. Ver `LICENSE` y `NOTICE`.
