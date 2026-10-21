#!/usr/bin/env python3
"""Validate the akuri-packs registry.

Checks that every `packs.yaml` entry resolves to an existing `pack.yaml`, that the
manifest's `pack`/`technology`/`version` match the registry, and that no pack is
duplicated. Also reports pack folders that are not registered (excluding nested
examples and node_modules).

Usage: python3 tools/check-packs.py [--root <akuri-packs>]
Exit: 0 PASS ; 1 FAIL
"""

import argparse
import re
import sys
from pathlib import Path

try:
    import yaml
except ImportError:  # pragma: no cover
    yaml = None

SKIP = {"node_modules", ".git", "examples", "dist", "build", "vendor", "__pycache__"}


def read_manifest(path: Path) -> dict:
    data = {}
    for line in path.read_text(encoding="utf-8").splitlines():
        if line.strip() == "---":
            continue
        m = re.match(r"^([A-Za-z0-9_-]+):\s*(.*)$", line)
        if not m:
            continue
        key, value = m.group(1), m.group(2).strip()
        if value and not value.startswith("#"):
            data[key] = value.strip('"').strip("'")
    return data


def read_registry(path: Path) -> dict:
    if yaml is not None:
        for doc in yaml.safe_load_all(path.read_text(encoding="utf-8")):
            if isinstance(doc, dict) and isinstance(doc.get("packs"), dict):
                return doc
    raise SystemExit("FAIL: packs.yaml is not a valid registry document")


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", default=str(Path(__file__).resolve().parents[1]))
    args = ap.parse_args()
    root = Path(args.root).resolve()
    registry = read_registry(root / "packs.yaml")
    entries = registry["packs"]

    failures = []
    seen_tech = {}
    for key, value in entries.items():
        raw = value.get("path") if isinstance(value, dict) else None
        if not raw:
            failures.append(f"{key}: missing path")
            continue
        path = (root / raw).resolve()
        manifest = path / "pack.yaml"
        if not manifest.is_file():
            failures.append(f"{key}: missing {manifest}")
            continue
        data = read_manifest(manifest)
        if data.get("pack") != key:
            failures.append(f"{key}: pack.yaml pack={data.get('pack')!r}")
        if data.get("technology") != (value.get("technology") or key):
            failures.append(f"{key}: technology={data.get('technology')!r} != {value.get('technology')!r}")
        if str(data.get("version")) != str(value.get("version")):
            failures.append(f"{key}: version={data.get('version')!r} != {value.get('version')!r}")
        tech = value.get("technology") or key
        if tech in seen_tech:
            failures.append(f"{key}: duplicate technology {tech!r} also declared by {seen_tech[tech]}")
        seen_tech[tech] = key

    registered = {(root / str(v.get("path"))).resolve() for v in entries.values() if isinstance(v, dict) and v.get("path")}
    for manifest in sorted(root.rglob("pack.yaml")):
        if any(part in SKIP for part in manifest.parts):
            continue
        if manifest.parent.resolve() not in registered:
            failures.append(f"unregistered pack: {manifest.parent.relative_to(root)}")

    if failures:
        for item in failures:
            print(f"FAIL: {item}")
        print(f"RESULT: FAIL ({len(failures)} findings, {len(entries)} registry entries)")
        return 1
    print(f"PASS: {len(entries)} registry entries, every pack resolves and matches")
    return 0


if __name__ == "__main__":
    sys.exit(main())
