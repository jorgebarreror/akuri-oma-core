#!/usr/bin/env python3
"""GATE for rule: connector-declares-manifest (Data Connect).

Every connector directory under `connectors/` must declare a `connector.yaml` that
names the connector (`connectorId`). The manifest is the connector's identity; without
it the connector cannot be referenced from `dataconnect.yaml`.

Note: the connector-level `authMode` is OPTIONAL in the Data Connect spec (it defaults
to NO_ACCESS); operation-level authorization is enforced by operation-declares-auth.

- --action=audit : FAIL if any connector directory lacks connector.yaml or connectorId.
- --action=create/fix : report the offenders (a human adds the manifest); FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

SKIP = ("node_modules", "dist", ".dataconnect", ".git")


def connector_dirs(root: Path):
    base = root / "connectors" if (root / "connectors").is_dir() else root
    dirs = []
    for d in sorted(base.iterdir()) if base.is_dir() else []:
        if not d.is_dir() or d.name.startswith("."):
            continue
        if any(d.glob("*.gql")) or (d / "connector.yaml").exists():
            dirs.append(d)
    return dirs


def offenses(root: Path):
    out = []
    for d in connector_dirs(root):
        manifest = d / "connector.yaml"
        if not manifest.exists():
            out.append((d, "missing connector.yaml"))
            continue
        text = manifest.read_text(encoding="utf-8", errors="ignore")
        if not re.search(r"^\s*connectorId\s*:", text, re.MULTILINE):
            out.append((d, "missing connectorId"))
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Every connector declares connector.yaml (connectorId).")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    dirs = connector_dirs(root)
    if not dirs:
        print(f"FAIL: no connector directories found under {args.path}")
        return 1

    bad = offenses(root)
    if bad:
        for d, why in bad:
            print(f"FAIL: connector {d.name}: {why}")
        print(f"FAIL: {len(bad)} connector manifest problem(s)")
        return 1
    print(f"PASS: all {len(dirs)} connectors declare connector.yaml with connectorId")
    return 0


if __name__ == "__main__":
    sys.exit(main())
