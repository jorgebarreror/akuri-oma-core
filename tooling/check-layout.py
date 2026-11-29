#!/usr/bin/env python3
"""Gate: the component layout declared in manifest.yaml is the layout on disk.

The consolidation preserved each source repository's path, which left `packs`
under `oma/` and `capabilities` at the root. That was provenance, not design.
This gate makes the manifest the single source of the product layout:

  - every `components.<name>` path exists and is a directory
  - every `contracts.<name>` path exists and is a file
  - no component escapes the repository root
  - `packs` and `capabilities` are siblings (the two product libraries)

Usage:
    python3 tooling/check-layout.py [--json]

Exit: 0 PASS, 1 FAIL, 2 unreadable manifest.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MANIFEST = ROOT / "manifest.yaml"


def parse(text: str) -> tuple[dict[str, str], dict[str, str]]:
    components: dict[str, str] = {}
    contracts: dict[str, str] = {}
    section: str | None = None
    parent: str | None = None
    for raw in text.splitlines():
        line = raw.split("#", 1)[0].rstrip()
        if not line.strip():
            continue
        indent = len(line) - len(line.lstrip())
        match = re.match(r"^([A-Za-z0-9_-]+):\s*(.*)$", line.strip())
        if not match:
            continue
        key, value = match.group(1), match.group(2).strip()
        if indent == 0:
            section = key if key in ("components", "contracts") else None
            parent = None
            continue
        if section == "components" and indent == 2:
            if value:
                components[key] = value
                parent = None
            else:
                parent = key
        elif section == "components" and indent == 4 and parent:
            components[f"{parent}.{key}"] = value
        elif section == "contracts" and indent == 2 and value:
            contracts[key] = value
    return components, contracts


def main() -> int:
    ap = argparse.ArgumentParser(description="Validate the product layout against manifest.yaml.")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()

    if not MANIFEST.is_file():
        print(f"FAIL check-layout: {MANIFEST} not found", file=sys.stderr)
        return 2
    components, contracts = parse(MANIFEST.read_text(encoding="utf-8"))
    errors: list[str] = []

    for name, rel in components.items():
        path = Path(rel)
        if path.is_absolute() or ".." in path.parts:
            errors.append(f"components.{name}: path must stay inside the repo: {rel}")
        elif not (ROOT / rel).is_dir():
            errors.append(f"components.{name}: missing directory: {rel}")

    for name, rel in contracts.items():
        if not (ROOT / rel).is_file():
            errors.append(f"contracts.{name}: missing file: {rel}")

    packs = components.get("packs")
    caps = components.get("capabilities")
    if packs and caps and Path(packs).parent != Path(caps).parent:
        errors.append(
            "packs and capabilities must be siblings: "
            f"{packs} vs {caps}"
        )

    result = {
        "pass": not errors,
        "manifest": str(MANIFEST),
        "components": components,
        "contracts": contracts,
        "errors": errors,
    }
    if args.json:
        print(json.dumps(result, indent=2, ensure_ascii=False))
    elif errors:
        print(f"FAIL check-layout: {len(errors)} error(s)")
        for error in errors:
            print(f"  {error}")
    else:
        print(
            f"PASS check-layout: {len(components)} components and "
            f"{len(contracts)} contracts match manifest.yaml"
        )
    return 0 if not errors else 1


if __name__ == "__main__":
    raise SystemExit(main())
