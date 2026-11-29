#!/usr/bin/env python3
"""Build documentation artifacts: PDF per manual, MkDocs portal and manifest.

Usage:
  python3 build-docs.py --repo . [--no-pdf] [--no-site] [--publish-app] [--write-ledger]
"""
from __future__ import annotations

import argparse
import hashlib
import json
import shutil
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path


def load_json(path: Path):
    with path.open("r", encoding="utf-8") as handle:
        return json.load(handle)


def write_json(path: Path, data) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    tmp.replace(path)


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for chunk in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def sha_tree(root: Path, paths: list[Path]) -> str:
    digest = hashlib.sha256()
    for path in sorted(paths):
        rel = path.relative_to(root).as_posix()
        digest.update(rel.encode("utf-8"))
        digest.update(b"\0")
        digest.update(sha256_file(path).encode("ascii"))
        digest.update(b"\0")
    return digest.hexdigest()


def manual_files(repo: Path, spec: dict) -> list[Path]:
    source = repo / spec["source"]
    files = sorted(p for p in source.glob("*.md") if p.is_file())
    if spec.get("assets") and (repo / spec["assets"]).is_dir():
        files += sorted(p for p in (repo / spec["assets"]).rglob("*") if p.is_file())
    return files


def run(command: str, cwd: Path) -> tuple[bool, str]:
    result = subprocess.run(command, shell=True, cwd=cwd, capture_output=True, text=True)
    output = (result.stdout or "") + (result.stderr or "")
    return result.returncode == 0, output.strip()


def build_pdf(repo: Path, manual_id: str, spec: dict) -> bool:
    command = spec.get("build")
    if not command:
        print(f"  {manual_id}: sin comando build; PDF no regenerado")
        return False
    ok, output = run(command, repo)
    print(f"  {manual_id}: {'PDF OK' if ok else 'PDF FAIL'}")
    if not ok:
        print(output[-1200:])
    return ok


def build_site(repo: Path, config: dict) -> bool:
    presentation = config.get("presentation") or {}
    if presentation.get("site") != "mkdocs":
        print("  sitio: deshabilitado (presentation.site ≠ mkdocs)")
        return True
    config_rel = presentation.get("siteConfig")
    if not config_rel or not (repo / config_rel).is_file():
        print(f"  sitio: falta configuración {config_rel}")
        return False
    site_dir = presentation.get("siteDir")
    args = ["build", "-f", config_rel]
    if site_dir:
        args += ["-d", site_dir]
    if shutil.which("mkdocs"):
        command = "mkdocs " + " ".join(f'"{item}"' for item in args)
    elif shutil.which("uvx"):
        command = "uvx --from mkdocs-material mkdocs " + " ".join(f'"{item}"' for item in args)
    else:
        print("  sitio: BLOCKED — instala mkdocs-material (uv tool install mkdocs-material)")
        return False
    ok, output = run(command, repo)
    print(f"  sitio: {'OK' if ok else 'FAIL'} -> {site_dir}")
    if not ok:
        print(output[-1500:])
    return ok


def publish_app(repo: Path, config: dict) -> bool:
    presentation = config.get("presentation") or {}
    mapping = presentation.get("publishPdf") or {}
    if not mapping:
        print("  app: sin publishPdf declarado")
        return True
    ok = True
    for manual_id, target_rel in mapping.items():
        spec = (config.get("manuals") or {}).get(manual_id)
        if not spec or not spec.get("pdf"):
            print(f"  app: {manual_id} no declara PDF")
            ok = False
            continue
        source = repo / spec["pdf"]
        target = repo / target_rel
        if not source.is_file():
            print(f"  app: falta PDF {source}")
            ok = False
            continue
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(source, target)
        print(f"  app: {manual_id} -> {target_rel}")
    return ok


def write_ledger(repo: Path, config: dict) -> None:
    rel = config.get("ledger")
    if not rel:
        return
    archive = repo / config["archive"]
    files = sorted(p for p in archive.rglob("*") if p.is_file())
    write_json(repo / rel, {
        "generatedAt": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "files": {p.relative_to(repo).as_posix(): sha256_file(p) for p in files},
    })
    print(f"  ledger: {len(files)} archivos congelados")


def main() -> int:
    parser = argparse.ArgumentParser(description="Build documentation artifacts")
    parser.add_argument("--repo", default=".")
    parser.add_argument("--config", default="docs.config.json")
    parser.add_argument("--no-pdf", action="store_true")
    parser.add_argument("--no-site", action="store_true")
    parser.add_argument("--publish-app", action="store_true")
    parser.add_argument("--write-ledger", action="store_true")
    args = parser.parse_args()

    repo = Path(args.repo).expanduser().resolve()
    config_path = repo / args.config
    if not config_path.is_file():
        print(f"BLOCKED: contrato no encontrado: {config_path}")
        return 2
    config = load_json(config_path)
    manuals = config.get("manuals") or {}
    ok = True

    print(f"DOCS BUILD — {config.get('project')}")
    entries = {}
    for manual_id, spec in manuals.items():
        if not args.no_pdf:
            ok = build_pdf(repo, manual_id, spec) and ok
        files = manual_files(repo, spec)
        pdf = repo / spec["pdf"] if spec.get("pdf") else None
        entries[manual_id] = {
            "edition": str(spec.get("edition")),
            "app": str(spec.get("app")),
            "sourceHash": sha_tree(repo, files),
            "pdf": spec.get("pdf"),
            "pdfHash": sha256_file(pdf) if pdf and pdf.is_file() else None,
            "builtAt": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        }

    manifest_rel = config.get("manifest")
    if manifest_rel:
        write_json(repo / manifest_rel, {
            "generatedAt": datetime.now(timezone.utc).isoformat(timespec="seconds"),
            "project": config.get("project"),
            "manuals": entries,
        })
        print(f"  manifiesto: {manifest_rel}")

    if not args.no_site:
        ok = build_site(repo, config) and ok
    if args.publish_app:
        ok = publish_app(repo, config) and ok
    if args.write_ledger:
        write_ledger(repo, config)

    print(f"RESULT: {'PASS' if ok else 'FAIL'}")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
