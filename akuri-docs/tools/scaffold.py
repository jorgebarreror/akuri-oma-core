#!/usr/bin/env python3
"""Scaffold the akuri-docs structure in a project.

Usage:
  python3 scaffold.py --repo ../proyecto --project PROYECTO \
      --manuals usuario,tecnico [--edition 0.1] [--app 0.1.0] [--force]
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from datetime import date
from pathlib import Path

HERE = Path(__file__).resolve().parent
TEMPLATES = HERE.parent / "templates"


def render(text: str, values: dict) -> str:
    for key, value in values.items():
        text = text.replace("{{" + key + "}}", str(value))
    return text


def read_template(name: str) -> str:
    return (TEMPLATES / name).read_text(encoding="utf-8")


def write(path: Path, content: str, force: bool) -> bool:
    if path.exists() and not force:
        print(f"  skip (existe): {path}")
        return False
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8")
    print(f"  wrote: {path}")
    return True


def slug(value: str) -> str:
    value = value.strip().lower()
    value = re.sub(r"[^a-z0-9]+", "-", value)
    return value.strip("-") or "manual"


def main() -> int:
    parser = argparse.ArgumentParser(description="Scaffold akuri-docs")
    parser.add_argument("--repo", default=".")
    parser.add_argument("--project", required=True)
    parser.add_argument("--manuals", default="usuario,tecnico")
    parser.add_argument("--edition", default="0.1")
    parser.add_argument("--app", default="0.1.0")
    parser.add_argument("--date", default=date.today().isoformat())
    parser.add_argument("--force", action="store_true")
    args = parser.parse_args()

    repo = Path(args.repo).expanduser().resolve()
    if not repo.is_dir():
        print(f"BLOCKED: repo no existe: {repo}")
        return 2

    manuals = [slug(item) for item in args.manuals.split(",") if item.strip()]
    values = {
        "PROJECT": args.project,
        "EDITION": args.edition,
        "APP": args.app,
        "DATE": args.date,
    }

    print(f"SCAFFOLD — {args.project} en {repo}")
    manuals_root = repo / "manuals"
    for directory in ("latest", "updates", "archive"):
        (manuals_root / directory).mkdir(parents=True, exist_ok=True)

    version_file = repo / "app/api/package.json"
    if not version_file.is_file():
        version_file = manuals_root / "version.json"
        write(version_file, json.dumps({"version": args.app}, indent=2) + "\n", args.force)

    config = json.loads(render(read_template("docs.config.json"), values))
    config["appVersion"] = str(version_file.relative_to(repo))
    for manual_id, spec in config.get("manuals", {}).items():
        spec["edition"] = args.edition
        spec["app"] = args.app
        spec.pop("build", None)
        spec["pdf"] = f"manuals/latest/{manual_id}/pdf/{manual_id}.pdf"
    config["manuals"] = {manual_id: config["manuals"].get(manual_id, config["manuals"]["usuario"]) for manual_id in manuals}
    for manual_id in manuals:
        spec = config["manuals"][manual_id]
        spec["title"] = "Manual del Usuario" if manual_id == "usuario" else (
            "Manual Técnico" if manual_id == "tecnico" else f"Manual {manual_id.title()}"
        )
        spec["root"] = f"manuals/latest/{manual_id}"
        spec["source"] = f"manuals/latest/{manual_id}/md"
        spec["assets"] = f"manuals/latest/{manual_id}/img"
        # El PDF se declara cuando el proyecto implemente su comando de build.
        spec["pdf"] = None
        spec["captures"] = f"manuals/latest/{manual_id}/capture-report.json" if manual_id == "usuario" else None
        if spec["captures"] is None:
            spec.pop("captures", None)
    write(repo / "docs.config.json", json.dumps(config, ensure_ascii=False, indent=2) + "\n", args.force)

    write(manuals_root / "README.md", render(read_template("manuals.README.md"), values), args.force)
    write(manuals_root / "VERSIONS.md", render(read_template("VERSIONS.md"), values), args.force)
    write(manuals_root / "index.md", render(read_template("manuals.index.md"), values), args.force)

    nav = []
    for manual_id in manuals:
        title = config["manuals"][manual_id]["title"]
        nav.append(f"  - {title}:")
        nav.append(f"      - Portada: latest/{manual_id}/README.md")
        nav.append(f"      - 01 — Capítulo: latest/{manual_id}/md/01-capitulo.md")
    write(
        repo / "mkdocs.yml",
        render(read_template("mkdocs.yml"), {**values, "SITE_DIR": "site-docs", "NAV": "\n".join(nav)}),
        args.force,
    )

    for manual_id in manuals:
        root = repo / "manuals/latest" / manual_id
        (root / "md").mkdir(parents=True, exist_ok=True)
        (root / "img").mkdir(parents=True, exist_ok=True)
        (root / "pdf").mkdir(parents=True, exist_ok=True)
        (root / "scripts").mkdir(parents=True, exist_ok=True)
        manual_values = {
            **values,
            "TITLE": config["manuals"][manual_id]["title"],
            "MANUAL": manual_id,
            "AUDIENCE": "Completar",
            "SCOPE": "Primera edición",
        }
        write(root / "README.md", render(read_template("manual.README.md"), manual_values), args.force)
        write(root / "VERSION.md", render(read_template("manual.VERSION.md"), manual_values), args.force)
        write(root / "CHANGELOG.md", render(read_template("manual.CHANGELOG.md"), manual_values), args.force)
        chapter = render(read_template("chapter.template.md"), {
            **manual_values,
            "N": "01",
            "SECTION": "1",
            "SECTION_TITLE": "Alcance",
            "PROFILES": "Completar",
            "CAPTION": "Captura de referencia",
            "IMAGE": "../img/01-referencia.png",
            "SOURCE": "Completar",
            "ROUTE": "Completar",
        })
        write(root / "md/01-capitulo.md", chapter, args.force)
        if manual_id == "usuario":
            write(root / "capture-report.json", render(read_template("capture-report.template.json"), {
                **manual_values,
                "COMMIT": "pendiente",
                "DATE_ISO": args.date + "T00:00:00Z",
            }), args.force)

    (repo / ".gitignore").parent.mkdir(parents=True, exist_ok=True)
    gitignore = repo / ".gitignore"
    marker = "# akuri-docs\nsite-docs/\nmanuals/.docs-manifest.json\n"
    if gitignore.is_file():
        current = gitignore.read_text(encoding="utf-8")
        if "akuri-docs" not in current:
            write(gitignore, current.rstrip() + "\n\n" + marker, True)
    else:
        write(gitignore, marker, True)

    print("RESULT: PASS")
    return 0


if __name__ == "__main__":
    sys.exit(main())
