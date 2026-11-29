#!/usr/bin/env python3
"""DETERMINISTIC TOOL: doc-build-epic / doc-build-transversal (scaffolders).

Scaffold an epic folder + index, or a transversal document from the pack template.
--action=create refuses to overwrite unless --force; --action=fix fills missing bits.

Usage:
    python3 tools/build-epic.py --root <corpus> --epic <slug> --project <p> \
        --transversals <slug,slug,...> [--title <text>] [--force]
    python3 tools/build-transversal.py --root <corpus> --epic <slug> --transversal <slug> \
        --project <p> [--title <text>] [--force]

Exit:
    0 -> PASS ; 1 -> FAIL
"""

import argparse
import sys
from datetime import date
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from doc_lib import resolve_epic_folder  # noqa: E402

TEMPLATE_TRANSVERSAL = """---
file: transversal-{transversal}.md
doc-type: TRANSVERSAL
level: L3
area: A2
position: {position}
title: {title}
summary: Transversal document for {title} — integral coverage across every layer.
epic: {epic}
transversal: {transversal}
project: {project}
layers: descripcion reglas persistencia backend frontend-logica frontend-visual experiencias-visuales trazabilidad
flows: []
routes: []
models: []
---

# Transversal — {title} (épica {epic})

## SECTION 01-DESCRIPCION

- **user-story:** Como <actor>, quiero <capacidad> para <beneficio>.
- **use-case:** <caso de uso>
- **ux-ui:** <experiencia>

## SECTION 02-REGLAS

- **{epic}.{transversal}.R01:** <regla>

## SECTION 03-PERSISTENCIA

<!-- entities, fields, constraints, migrations -->

## SECTION 04-BACKEND

<!-- module, use-cases, endpoints, permissions -->

## SECTION 05-FRONTEND-LOGICA

<!-- state, guards, data flow -->

## SECTION 06-FRONTEND-VISUAL

- **sketch:** sketches/{transversal}.adl

## SECTION 07-EXPERIENCIAS-VISUALES

<!-- flows, states, responsive -->

## SECTION 08-TRAZABILIDAD

<!-- top-down: funcionalidad -> elementos por capa ; bottom-up: elementos -> funcionalidad -->
"""

TEMPLATE_INDEX = """---
file: README.md
doc-type: EPIC
level: L3
area: A2
position: 1
title: {title}
summary: Epic {epic} — index and coverage contract for project {project}.
epic: {epic}
project: {project}
corpus-root: {corpus_rel}
transversals: {transversals}
---

# Épica — {title} ({epic})

Cada transversal es un documento integral que cubre todas las capas:
descripción (user story / caso de uso / UX-UI), reglas, persistencia, backend,
frontend-lógica, frontend-visual (sketch ADL) y experiencias visuales, más la
trazabilidad doc↔código que orienta construcción y auditoría.

## Transversales

| Transversal | Archivo |
|---|---|
{rows}

## Cobertura

Toda funcionalidad de esta épica se documenta en exactamente un transversal
(su índice se mantiene en la pestaña `transversals` del frontmatter).
"""


TEMPLATE_SKETCH = """# Page: {slug} — placeholder sketch.
PAGE {slug}
  USES | layout=shell
  THEME | ds=example-app | mode=light
  AREA body
    SECTION main
      STATE | name=loading|ready|error
    END
  END
END
"""


def _write_sketch(epic_folder: Path, slug: str, force: bool) -> int:
    target = epic_folder / "sketches" / f"{slug}.adl"
    if target.exists() and not force:
        print(f"FAIL: sketch already exists (use --force): {target}")
        return 1
    target.write_text(TEMPLATE_SKETCH.format(slug=slug), encoding="utf-8")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Scaffold epic or transversal.")
    sub = parser.add_subparsers(dest="kind", required=True)

    p_epic = sub.add_parser("epic")
    p_epic.add_argument("--root", required=True)
    p_epic.add_argument("--epic", required=True)
    p_epic.add_argument("--project", required=True)
    p_epic.add_argument("--transversals", required=True)
    p_epic.add_argument("--title", default=None)
    p_epic.add_argument("--force", action="store_true")

    p_tr = sub.add_parser("transversal")
    p_tr.add_argument("--root", required=True)
    p_tr.add_argument("--epic", required=True)
    p_tr.add_argument("--transversal", required=True)
    p_tr.add_argument("--project", required=True)
    p_tr.add_argument("--title", default=None)
    p_tr.add_argument("--force", action="store_true")

    args = parser.parse_args()
    root = Path(args.root).resolve()
    if not root.is_dir():
        print(f"FAIL: corpus root not found: {root}")
        return 1

    if args.kind == "epic":
        return _build_epic(root, args)
    return _build_transversal(root, args)


def _build_epic(root: Path, args) -> int:
    epic_folder = resolve_epic_folder(root, args.epic)
    if epic_folder.exists() and not args.force:
        print(f"FAIL: epic already exists (use --force to overwrite): {epic_folder}")
        return 1
    epic_folder.mkdir(parents=True, exist_ok=True)
    (epic_folder / "sketches").mkdir(exist_ok=True)
    (epic_folder / "rules").mkdir(exist_ok=True)

    slugs = [s.strip() for s in args.transversals.split(",") if s.strip()]
    title = args.title or args.epic.replace("-", " ").title()
    rows = "\n".join(
        f"| {s.replace('-', ' ').title()} | transversal-{s}.md |" for s in slugs
    )
    corpus_rel = str(epic_folder.relative_to(root))
    (epic_folder / "README.md").write_text(
        TEMPLATE_INDEX.format(
            title=title, epic=args.epic, project=args.project,
            corpus_rel=corpus_rel, transversals=" ".join(slugs), rows=rows,
        ),
        encoding="utf-8",
    )
    for i, s in enumerate(slugs, start=2):
        _write_transversal(epic_folder, args.epic, s, args.project, i, None, force=True)
        _write_sketch(epic_folder, s, force=True)
    print(f"PASS: epic {args.epic} scaffolded at {epic_folder} ({len(slugs)} transversals)")
    return 0


def _build_transversal(root: Path, args) -> int:
    epic_folder = resolve_epic_folder(root, args.epic)
    if not epic_folder.exists():
        print(f"FAIL: epic folder not found: {epic_folder}")
        return 1
    existing = [p for p in epic_folder.iterdir() if p.is_file()]
    position = 1 + len(list(epic_folder.glob("transversal-*.md")))
    return _write_transversal(
        epic_folder, args.epic, args.transversal, args.project, position,
        args.title, args.force,
    )


def _write_transversal(epic_folder: Path, epic: str, transversal: str, project: str,
                       position: int, title: str | None, force: bool) -> int:
    target = epic_folder / f"transversal-{transversal}.md"
    if target.exists() and not force:
        print(f"FAIL: transversal already exists (use --force): {target}")
        return 1
    t = title or transversal.replace("-", " ").title()
    target.write_text(
        TEMPLATE_TRANSVERSAL.format(
            transversal=transversal, position=position, title=t,
            epic=epic, project=project,
        ),
        encoding="utf-8",
    )
    print(f"PASS: transversal {transversal} written to {target}")
    return 0


if __name__ == "__main__":
    sys.exit(main())