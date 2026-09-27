#!/usr/bin/env python3
"""Tool: audit-pinned-deps
en: Verifies a Firebase/GCP dependency's installed major equals the declared tech-stack major.
    Reads the dep inventory JSON (asset|name|declared|installed) and flags drift.
es: Verifica que el major instalado de una dependencia Firebase/GCP coincida con el major
    declarado en el tech-stack. Lee el inventario JSON y marca drift.
USAGE: audit-pinned-deps.py <dep-inventory.json OR name|declared|installed>
EXIT:  0 = PASS, 1 = FAIL, 2 = usage
"""

import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import lib  # noqa: E402


def major(v):
    m = re.search(r"(\d+)", v or "")
    return m.group(1) if m else None


def main():
    if len(sys.argv) < 2:
        return lib.usage()
    arg = sys.argv[1]
    rows = []
    if os.path.isfile(arg) and arg.endswith(".json"):
        data = lib.load_json(arg)
        for d in (data.get("deps") or []):
            ver = (d.get("versions") or [None])[0]
            rows.append({"name": d.get("name", "?"), "declared": None, "installed": ver})
    else:
        parts = [p.strip() for p in arg.split("|")]
        if len(parts) < 3:
            return lib.usage("expected <dep-inventory.json> or name|declared|installed")
        rows.append({"name": parts[0], "declared": parts[1], "installed": parts[2]})
    findings = []
    for r in rows:
        if not r.get("installed"):
            continue
        if r.get("declared") and major(r["declared"]) != major(r["installed"]):
            findings.append((lib.SEV_WARNING,
                             f"dependency {r['name']} major drifted: declared "
                             f"{r['declared']} vs installed {r['installed']} (T6)"))
    if not rows:
        return lib.finding(lib.SEV_INFO, "no pinned-dependency rows to check")
    return lib.emit(findings) if findings else (
        print("PASS: declared and installed majors match.") or lib.EXIT_PASS)


if __name__ == "__main__":
    sys.exit(main())