#!/usr/bin/env python3
"""GATE for rule: business-layer-structure (Angular).

Everything of the LOGIC layer lives in structured files under the page's `business/`
folder, with canonical folders and suffixes:

  business/contracts/<page>.state.contract.ts   (the seam)
  business/state/<page>.state.service.ts        (state + interaction)
  business/data/<page>.data.service.ts          (sole backend contact)
  business/data/<page>.mock.data.ts             (fake data, same type as real)
  business/models/<page>.model.ts               (typed models)

- --action=audit : FAIL on any business/**/*.ts outside a canonical folder/suffix.
- --action=create/fix : report the offending files (a human moves/renames); FAIL if any remain.
"""

import argparse
import sys
from pathlib import Path

LAYOUT = {
    "contracts": (".state.contract.ts",),
    "state": (".state.service.ts",),
    "data": (".data.service.ts", ".mock.data.ts"),
    "models": (".model.ts",),
}
SKIP_DIRS = ("node_modules", "dist", "build", ".git")


def offenders(root: Path):
    out = []
    for p in root.rglob("*.ts"):
        if not p.is_file() or "business" not in p.parts or any(s in p.parts for s in SKIP_DIRS):
            continue
        if p.name.endswith(".spec.ts") or p.name == "index.ts":
            continue
        parts = p.parts
        i = parts.index("business")
        rel = parts[i + 1:]
        if not rel:
            out.append((p, "file sits directly under business/ (no canonical folder)"))
            continue
        top = rel[0]
        if top not in LAYOUT:
            out.append((p, f"business/{top} is not a canonical folder {list(LAYOUT)}"))
            continue
        if not p.name.endswith(LAYOUT[top]):
            out.append((p, f"expected suffix {LAYOUT[top]} under business/{top}"))
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Business layer canonical structure.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    bad = offenders(root)
    if bad:
        for p, why in bad:
            print(f"FAIL: {why}: {p}")
        return 1
    print("PASS: the business layer uses canonical folders and suffixes")
    return 0


if __name__ == "__main__":
    sys.exit(main())
