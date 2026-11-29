#!/usr/bin/env python3
"""check-no-hardcode — no literal visual values in the page or its sections.

Inline `style={{ ... }}` carrying a literal color, measure or number is forbidden; use a
token or a DS variant. Entry: --page-root <dir>. Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "lib"))
from gate import emit, read_all  # noqa: E402

STYLE = re.compile(r"style=\{\{([^}]*)\}\}")
LITERAL = re.compile(r"#[0-9a-fA-F]{3,8}|\b\d+(px|rem|em|vh|vw)\b|:\s*['\"]?\d+")


def main() -> int:
    ap = argparse.ArgumentParser(description="No hardcoded visual values.")
    ap.add_argument("--page-root", required=True)
    args = ap.parse_args()
    failures = []
    for p, text in read_all(Path(args.page_root), suffixes=(".tsx",)).items():
        for body in STYLE.findall(text):
            if LITERAL.search(body):
                failures.append(f"{p.name}: inline style with a literal value '{body.strip()}' — use a token/variant")
    return emit("no-hardcode", failures)


if __name__ == "__main__":
    sys.exit(main())
