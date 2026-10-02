#!/usr/bin/env python3
"""check-section-architecture — sections are dumb: they never import the data layer.

A `sections/*.tsx` receives its data via props and emits events; it must not import
`*.data.ts` (or fetch). Entry: --page-root <dir>. Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "lib"))
from gate import emit  # noqa: E402

IMPORT = re.compile(r"""(?:from|import)\s*\(?\s*['"]([^'"]+)['"]""")
FETCH = re.compile(r"\bfetch\s*\(")


def main() -> int:
    ap = argparse.ArgumentParser(description="Sections are dumb (props in, events out).")
    ap.add_argument("--page-root", required=True)
    args = ap.parse_args()
    sections = Path(args.page_root) / "sections"
    failures = []
    if sections.is_dir():
        for p in sections.rglob("*.tsx"):
            text = p.read_text(encoding="utf-8", errors="ignore")
            if any(spec.endswith(".data") or spec.endswith(".data.ts") for spec in IMPORT.findall(text)):
                failures.append(f"{p.name}: a section imports the data layer — pass data via props")
            if FETCH.search(text):
                failures.append(f"{p.name}: a section calls fetch() — data comes via props")
    return emit("section-architecture", failures)


if __name__ == "__main__":
    sys.exit(main())
