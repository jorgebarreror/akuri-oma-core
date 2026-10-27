#!/usr/bin/env python3
"""Gate: the project's pack declaration matches the frozen library.

The project declares the packs it uses in `.akuri/01-tech-stack/stack.yaml`
(`packs: [{id, version}]`). This gate makes that declaration a contract:

S00  the project is registered and its `.akuri` root exists
S01  `01-tech-stack/stack.yaml` exists and declares a non-empty `packs` list
S02  every declared pack exists in the catalogue and the version matches
S03  every technology an instance uses that resolves to a pack is declared
S04  no pack id is declared twice

Technologies with no pack (typescript, redis, …) are reported as INFO, not failed.

Usage: check-stack.py --project <name> [--json]
Exit:  0 PASS ; 1 FAIL ; 2 invalid entry condition
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _akuri import project_akuri_root  # noqa: E402
from _packs import find_pack  # noqa: E402

try:
    import yaml
except ImportError:
    print("FAIL check-stack\nS00 PyYAML is required (pip install pyyaml)")
    sys.exit(2)

TECH_RE = re.compile(r"^technology:\s*(.+)$", re.M)


def technologies(root: Path) -> set[str]:
    found: set[str] = set()
    for path in (root / "02-instance-pool").rglob("*.md"):
        try:
            text = path.read_text(encoding="utf-8")
        except OSError:
            continue
        match = TECH_RE.search(text)
        if match:
            found.add(match.group(1).strip().strip("\"'"))
    return found


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--project", required=True)
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args()

    root = project_akuri_root(args.project)
    if not root:
        print(f"FAIL check-stack\n  S00 project '{args.project}' has no registered .akuri root")
        return 2

    fails: list[str] = []
    infos: list[str] = []
    declared: dict[str, str] = {}

    stack = root / "01-tech-stack" / "stack.yaml"
    if not stack.is_file():
        fails.append(f"S01 no stack.yaml at {stack}")
    else:
        try:
            data = yaml.safe_load(stack.read_text(encoding="utf-8")) or {}
        except yaml.YAMLError as exc:
            data = {}
            fails.append(f"S01 stack.yaml is not YAML: {exc}")
        packs = data.get("packs") if isinstance(data, dict) else None
        if not isinstance(packs, list) or not packs:
            fails.append("S01 stack.yaml declares no `packs` list")
        else:
            for item in packs:
                if not isinstance(item, dict):
                    fails.append("S01 a packs entry is not a mapping")
                    continue
                pack_id = str(item.get("id", "")).strip()
                version = str(item.get("version", "")).strip()
                if not pack_id or not version:
                    fails.append("S01 a packs entry lacks id or version")
                    continue
                if pack_id in declared:
                    fails.append(f"S04 pack '{pack_id}' is declared twice")
                    continue
                declared[pack_id] = version
                entry = find_pack(pack_id)
                if not entry:
                    fails.append(f"S02 declared pack '{pack_id}' is not in the catalogue")
                elif str(entry.get("version", "")).strip() != version:
                    fails.append(
                        f"S02 declared '{pack_id}' {version} != library {entry.get('version')}"
                    )

    for tech in sorted(technologies(root)):
        entry = find_pack(tech)
        if not entry:
            infos.append(tech)
            continue
        if declared and entry["key"] not in declared:
            fails.append(
                f"S03 instance technology '{tech}' resolves to pack '{entry['key']}', "
                f"not declared in stack.yaml"
            )

    status = "FAIL" if fails else "PASS"
    if args.json:
        print(json.dumps({"status": status, "project": args.project,
                          "declared": declared, "fails": fails, "no_pack": infos}, indent=2))
    else:
        print(f"{status} check-stack — {args.project}: {len(declared)} declared, "
              f"{len(infos)} technology(ies) without a pack")
        for fail in fails:
            print(f"  {fail}")
        if infos:
            print(f"  INFO no pack: {', '.join(infos)}")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
