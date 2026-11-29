# akuri-docs

Mecanismo uniforme para **crear, mantener, validar y presentar** documentación
de proyectos: manuales de usuario, manuales técnicos, guías de operación y sus
deltas por versión.

La uniformidad no la da el skill: la da un **contrato** (`docs.config.json`), un
**gate determinista** (`check-docs.py`), **plantillas** y un **build** que genera
PDF y portal desde el mismo Markdown.

```
check-docs.py --repo <repo>        → 0 PASS | 1 FAIL | 2 BLOCKED
build-docs.py --repo <repo>        → PDF + sitio + manifiesto de hashes
scaffold.py --repo <repo> ...      → estructura inicial
sync-opencode-skills.py            → publica el skill en OpenCode
```

## Qué añade

| Pieza | Qué hace |
|---|---|
| `protocol/DOCS-PROTOCOL.md` | ciclo de vida, estados, ediciones y reglas duras |
| `skills/akuri-docs/SKILL.md` | el mecanismo que sigue el agente |
| `templates/` | configuración, portada, VERSION, CHANGELOG, capítulo y mkdocs |
| `tools/scaffold.py` | crea la estructura y el contrato en un proyecto |
| `tools/check-docs.py` | gate D01–D14; el exit code decide |
| `tools/check-skills.py` | valida el contrato del skill (YAML, name, triggers) |
| `tools/run_fixtures.py` | prueba PASS y FAIL del gate en un fixture temporal |
| `tools/build-docs.py` | PDF por manual, portal MkDocs y manifiesto de hashes |
| `examples/example-project/` | caso genérico (usuario + técnico) |

## Estructura que impone

```
manuals/
├── README.md                  # política editorial del proyecto
├── VERSIONS.md                # matriz app ↔ edición ↔ manual
├── index.md                   # portada del portal
├── mkdocs.yml                 # presentación web
├── latest/
│   └── <manual>/
│       ├── README.md
│       ├── VERSION.md
│       ├── CHANGELOG.md
│       ├── md/                # fuente única
│       ├── img/               # capturas de la edición
│       ├── pdf/               # PDF publicado
│       └── scripts/           # captura y build del manual
├── updates/                   # deltas por versión
└── archive/                   # ediciones congeladas
```

## Cómo se usa en un proyecto

```bash
python3 oma/capabilities/akuri-docs/tools/scaffold.py --repo ../proyecto \
  --project PROYECTO --manuals usuario,tecnico

# editar contenido en manuals/latest/<manual>/md/

python3 oma/capabilities/akuri-docs/tools/check-docs.py --repo ../proyecto
python3 oma/capabilities/akuri-docs/tools/build-docs.py --repo ../proyecto
```

El proyecto solo aporta **contenido y configuración**. Las herramientas y el
gate son comunes y versionados una vez.

## Requisitos

- Python 3.11+.
- Para PDF: el comando declarado en `manuals.<id>.build` (pandoc/Playwright/…).
- Para portal: `mkdocs` o, si no está, `uvx --from mkdocs-material mkdocs`.

## Instalación del skill

```bash
python3 tools/sync-opencode-skills.py           # copia al canal de OpenCode
python3 tools/sync-opencode-skills.py --check   # detecta drift
```
