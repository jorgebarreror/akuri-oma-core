#!/usr/bin/env python3
"""Registry gate for A2 — the thin registry (projects + pack catalogue pointer).

R01  projects.yaml exists and is a YAML mapping with a `projects` mapping
R02  every project declares repo-location + akuri-root; a missing local
     checkout is a WARN unless --strict (the path is machine-local)
R03  every project's .akuri root exists (WARN: projects may not be adopted yet)
R04  the pack catalogue (../packs/packs.yaml) exists and lists packs

Usage: python3 tools/check-corpus.py [--root DIR] [--strict]
Exit:  0 PASS ; 1 FAIL (R03 only fails with --strict)
"""
from __future__ import annotations

import argparse
import sys
from pathlib import Path

try:
    import yaml
except ImportError:
    print("FAIL check-registry\nR00 PyYAML is required (pip install pyyaml)", file=sys.stderr)
    sys.exit(1)

ROOT = Path(__file__).resolve().parent.parent

from _paths import resolve_repo  # noqa: E402  (same directory)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--root", default=str(ROOT))
    parser.add_argument("--strict", action="store_true")
    args = parser.parse_args()

    root = Path(args.root).resolve()
    fails: list[str] = []
    warns: list[str] = []
    projects: dict = {}

    registry = root / "03-projects" / "projects.yaml"
    if not registry.is_file():
        fails.append(f"R01 registry not found: {registry}")
    else:
        try:
            data = yaml.safe_load(registry.read_text(encoding="utf-8"))
        except yaml.YAMLError as exc:
            data = None
            fails.append(f"R01 registry is not YAML: {exc}")
        if isinstance(data, dict) and isinstance(data.get("projects"), dict):
            projects = data["projects"]
        elif data is not None:
            fails.append("R01 registry has no `projects` mapping")

    for name, entry in sorted(projects.items()):
        if not isinstance(entry, dict):
            fails.append(f"R02 {name}: entry is not a mapping")
            continue
        location = str(entry.get("repo-location", "")).strip()
        akuri = str(entry.get("akuri-root", "")).strip()
        if not location or not akuri:
            fails.append(f"R02 {name}: repo-location and akuri-root are required")
            continue
        repo_path = resolve_repo(name, entry)
        if repo_path is None:
            fails.append(f"R02 {name}: cannot resolve repo-location {location!r}")
            continue
        if not repo_path.is_dir():
            message = f"R02 {name}: repo does not exist locally: {repo_path}"
            if args.strict:
                fails.append(message)
            else:
                warns.append(message)
            continue
        if not (repo_path / akuri).is_dir():
            warns.append(f"R03 {name}: akuri root missing: {repo_path / akuri}")

    catalogue = root.parent / "packs" / "packs.yaml"
    if not catalogue.is_file():
        fails.append(f"R04 pack catalogue not found: {catalogue}")
    else:
        try:
            packs = (yaml.safe_load(catalogue.read_text(encoding="utf-8")) or {}).get("packs")
        except yaml.YAMLError as exc:
            packs = None
            fails.append(f"R04 pack catalogue is not YAML: {exc}")
        if not isinstance(packs, dict) or not packs:
            fails.append("R04 pack catalogue has no packs")

    if args.strict:
        fails.extend(warns)
        warns = []

    status = "FAIL" if fails else "PASS"
    print(f"{status} check-registry — {len(projects)} project(s), catalogue {'ok' if catalogue.is_file() else 'missing'}")
    for fail in fails:
        print(f"  {fail}")
    for warn in warns:
        print(f"  WARN {warn}")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
