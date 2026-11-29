#!/usr/bin/env python3
"""check-spec-drift — declared = built: a page-spec's sections match the built sections.

If a `<page>.spec.yaml` exists beside the page, every `sections:` entry it declares MUST
resolve to a built section file. No spec → PASS (nothing to drift).
Entry: --page-root <dir>. Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "lib"))
from gate import emit  # noqa: E402


def declared_sections(text: str):
    m = re.search(r"^\s*sections\s*:\s*\[([^\]]*)\]", text, re.MULTILINE)
    if m:
        return [s.strip().strip("'\"") for s in m.group(1).split(",") if s.strip()]
    return []


def main() -> int:
    ap = argparse.ArgumentParser(description="Declared sections must be built.")
    ap.add_argument("--page-root", required=True)
    args = ap.parse_args()
    root = Path(args.page_root)
    spec = next(iter(root.glob("*.spec.yaml")), None) or next(iter(root.glob("*.spec.yml")), None)
    if spec is None:
        return emit("spec-drift", [])
    names = declared_sections(spec.read_text(encoding="utf-8", errors="ignore"))
    built = {p.stem.lower() for p in (root / "sections").rglob("*.tsx")} if (root / "sections").is_dir() else set()
    failures = [f"declared section '{n}' is not built" for n in names if n.lower() not in built]
    return emit("spec-drift", failures)


if __name__ == "__main__":
    sys.exit(main())
