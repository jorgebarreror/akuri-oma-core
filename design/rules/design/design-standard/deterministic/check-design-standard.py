#!/usr/bin/env python3
"""GATE for rule: design-standard (Akuri-OMA Design).

UI is expressed in STANDARD terms — the canonical/--ds-* vocabulary and the design
system's utilities — never the raw Tailwind palette. Literal colors are allowed only in
the declared source file(s). Delegates to the shared design-quality detector and fails on
any `tailwind-palette` finding.

Usage: check-design-standard.py [--action create|audit|fix] --path <file|dir> [--json]
Exit: 0 PASS; 1 FAIL; 2 invalid entry.
"""
import argparse
import json
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
DETECT = HERE.parents[1] / "design-quality" / "deterministic" / "check-design-quality.py"


def main() -> int:
    ap = argparse.ArgumentParser(description="Standard vocabulary gate (no raw Tailwind palette).")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", required=True)
    ap.add_argument("--json", action="store_true")
    a = ap.parse_args()
    if not Path(a.path).exists():
        print(f"FAIL: path not found: {a.path}")
        return 2
    r = subprocess.run([sys.executable, str(DETECT), "--action", "audit", "--json", "--path", a.path],
                       capture_output=True, text=True)
    try:
        data = json.loads(r.stdout or "{}")
    except Exception:  # noqa: BLE001
        print("FAIL: detector error")
        return 2
    findings = [f for f in data.get("findings", []) if f.get("rule") == "tailwind-palette"]
    if a.json:
        print(json.dumps({"total": len(findings), "findings": findings}, indent=2))
    elif not findings:
        print("PASS: design-standard — no raw Tailwind palette utilities")
    else:
        for f in findings:
            print(f"FAIL: [{f['rule']}] {f['file']}:{f['line']} — {f['message']}")
    return 0 if not findings else 1


if __name__ == "__main__":
    sys.exit(main())
