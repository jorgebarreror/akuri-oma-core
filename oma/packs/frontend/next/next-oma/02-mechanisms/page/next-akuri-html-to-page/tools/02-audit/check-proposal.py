#!/usr/bin/env python3
"""check-proposal — the integration plan exists and declares sections.

The conversion writes `<page-root>/docs/proposal/integration.plan.json`: the deterministic
contract HTML → OMA (sections, design system binding, data). It must be valid JSON and
declare at least one section. Entry: --page-root <dir>. Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import json
import sys
from pathlib import Path


def emit(scope, failures):
    if failures:
        for f in failures:
            print(f"FAIL: [{scope}] {f}")
        return 1
    print(f"PASS: [{scope}] ok")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description="Audit the HTML→page integration plan.")
    ap.add_argument("--page-root", required=True)
    args = ap.parse_args()
    root = Path(args.page_root)
    plan = root / "docs" / "proposal" / "integration.plan.json"
    failures = []
    if not plan.exists():
        failures.append(f"integration plan not found: {plan}")
    else:
        try:
            data = json.loads(plan.read_text(encoding="utf-8"))
        except Exception as ex:
            failures.append(f"integration plan is not valid JSON: {ex}")
            data = {}
        sections = data.get("sections")
        if not isinstance(sections, list) or not sections:
            failures.append("integration plan declares no sections")
    return emit("audit-proposal", failures)


if __name__ == "__main__":
    sys.exit(main())
