#!/usr/bin/env python3
"""Gate: the product repo holds no instance data and no generated artifact.

The product is the engine, the directives, the pack library and the
capabilities. A concrete project (its registry entry, its machine-local paths,
its `.akuri/`) is implementation, not product.

Errors:
  - a real `oma/specifications/03-projects/projects.yaml`
  - `local/`, `dist/`, `node_modules/`, `.venv/`, `__pycache__/`, `*.pyc`, `*.zip`
  - a client path under `/mnt/PROJECTS/<anything but 00-AKURI-OMA>`
  - a machine home path (`/home/<user>`, `/Users/<user>`)

Warnings (visible debt, not a build blocker):
  - absolute `/mnt/PROJECTS/00-AKURI-OMA` defaults (portability)
  - registered project names, when `--registry` is given

The checkers themselves are skipped by the path scan: their regexes contain the
patterns they detect.

Usage:
    python3 tooling/check-product.py [--registry projects.yaml] [--json]

Exit: 0 PASS (warnings allowed), 1 FAIL, 2 unreadable root.
"""

from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKIP_PREFIXES = ("tooling/",)
SKIP_NAMES = {"check-decoupling.py", "check-product.py"}

CLIENT_PATH = re.compile(r"""/mnt/PROJECTS/(?!00-AKURI-OMA(?:[/"'\s]|$))""")
PRODUCT_PATH = re.compile(r"/mnt/PROJECTS/00-AKURI-OMA(?:[/\"'\s]|$)")
HOME_PATH = re.compile(r"/(?:home|Users)/[A-Za-z0-9._-]+")
FORBIDDEN_DIRS = ("local/", "dist/", "node_modules/", ".venv/", "__pycache__/")
FORBIDDEN_SUFFIXES = (".pyc", ".zip")


def tracked(root: Path) -> list[str]:
    proc = subprocess.run(
        ["git", "-C", str(root), "ls-files"], capture_output=True, text=True
    )
    if proc.returncode != 0:
        return []
    return [line for line in proc.stdout.splitlines() if line]


def registry_names(path: Path | None) -> list[str]:
    if path is None or not path.is_file():
        return []
    names, in_projects = [], False
    for raw in path.read_text(encoding="utf-8").splitlines():
        line = raw.split("#", 1)[0].rstrip()
        if not line.strip():
            continue
        if re.match(r"^projects:\s*$", line):
            in_projects = True
            continue
        if in_projects:
            m = re.match(r"^  ([A-Za-z0-9][A-Za-z0-9._-]*):\s*$", line)
            if m:
                names.append(m.group(1))
            elif not line.startswith(" "):
                break
    return names


def is_text(path: Path) -> bool:
    try:
        path.read_text(encoding="utf-8")
        return True
    except (UnicodeDecodeError, OSError):
        return False


def main() -> int:
    ap = argparse.ArgumentParser(description="Fail when the product contains instance data.")
    ap.add_argument("--root", type=Path, default=ROOT)
    ap.add_argument("--registry", type=Path)
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()

    root = args.root.resolve()
    if not (root / ".git").is_dir():
        print(f"FAIL check-product: not a repository: {root}", file=sys.stderr)
        return 2
    files = tracked(root)
    if not files:
        print("FAIL check-product: no tracked files", file=sys.stderr)
        return 2

    errors: list[dict] = []
    warnings: list[dict] = []

    def add(bucket: list[dict], kind: str, path: str, detail: str) -> None:
        bucket.append({"rule": kind, "path": path, "detail": detail})

    names = registry_names(args.registry)
    name_res = [
        re.compile(rf"(?<![A-Za-z0-9]){re.escape(name)}(?![A-Za-z0-9])", re.I)
        for name in names
        if len(name) >= 4
    ]
    name_hits = 0
    for rel in files:
        if rel == "oma/specifications/03-projects/projects.yaml":
            add(errors, "instance-registry", rel, "real project registry in the product")
        if rel.startswith(FORBIDDEN_DIRS):
            add(errors, "generated", rel, "generated or machine-local directory")
        if any(part in {"node_modules", "__pycache__", ".venv"} for part in Path(rel).parts):
            add(errors, "generated", rel, "generated or machine-local path segment")
        if rel.endswith(FORBIDDEN_SUFFIXES):
            add(errors, "generated", rel, "generated artifact")
        if rel.startswith(SKIP_PREFIXES) or Path(rel).name in SKIP_NAMES:
            continue
        path = root / rel
        if not path.is_file() or not is_text(path):
            continue
        for lineno, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            where = f"{rel}:{lineno}"
            if CLIENT_PATH.search(line):
                add(errors, "client-path", where, "absolute client path")
            if HOME_PATH.search(line):
                add(errors, "machine-path", where, "absolute machine home path")
            if PRODUCT_PATH.search(line):
                add(warnings, "product-root-path", where, "absolute product root default")
            if name_res and any(rx.search(line) for rx in name_res):
                name_hits += 1

    if name_hits:
        add(
            warnings,
            "client-name",
            f"{name_hits} line(s)",
            f"registered project names from {args.registry}",
        )

    result = {
        "pass": not errors,
        "root": str(root),
        "files": len(files),
        "errors": errors,
        "warnings": warnings,
    }
    if args.json:
        print(json.dumps(result, indent=2, ensure_ascii=False))
    else:
        if errors:
            print(f"FAIL check-product: {len(errors)} error(s), {len(warnings)} warning(s)")
            for e in errors[:40]:
                print(f"  [{e['rule']}] {e['path']}: {e['detail']}")
        else:
            print(f"PASS check-product: {len(files)} files, {len(warnings)} warning(s)")
        for w in warnings[:10]:
            print(f"  warn [{w['rule']}] {w['path']}: {w['detail']}")
        if len(warnings) > 10:
            print(f"  ... {len(warnings) - 10} more warning(s)")
    return 0 if not errors else 1


if __name__ == "__main__":
    raise SystemExit(main())
