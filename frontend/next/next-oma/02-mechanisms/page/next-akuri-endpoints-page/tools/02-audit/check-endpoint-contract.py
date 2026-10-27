#!/usr/bin/env python3
"""check-endpoint-contract — declared endpoints appear in the data layer.

Every `requests[].endpoint` declared in a `<page>.spec.yaml` MUST appear in the page's
data layer (`*.data.ts`). No spec or no data layer → PASS (nothing to check).
Entry: --page-root <dir>. Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import re
import sys
from pathlib import Path


def emit(scope, failures):
    if failures:
        for f in failures:
            print(f"FAIL: [{scope}] {f}")
        return 1
    print(f"PASS: [{scope}] ok")
    return 0


def declared_endpoints(text: str):
    return re.findall(r"^\s*endpoint\s*:\s*(\S+)", text, re.MULTILINE)


def main() -> int:
    ap = argparse.ArgumentParser(description="Declared endpoints reach the data layer.")
    ap.add_argument("--page-root", required=True)
    args = ap.parse_args()
    root = Path(args.page_root)
    spec = next(iter(root.glob("*.spec.yaml")), None) or next(iter(root.glob("*.spec.yml")), None)
    data = list(root.glob("*.data.ts"))
    if spec is None or not data:
        return emit("endpoint-contract", [])
    endpoints = declared_endpoints(spec.read_text(encoding="utf-8", errors="ignore"))
    blob = "\n".join(p.read_text(encoding="utf-8", errors="ignore") for p in data)
    failures = [f"declared endpoint '{e}' not found in the data layer" for e in endpoints if e not in blob]
    return emit("endpoint-contract", failures)


if __name__ == "__main__":
    sys.exit(main())
