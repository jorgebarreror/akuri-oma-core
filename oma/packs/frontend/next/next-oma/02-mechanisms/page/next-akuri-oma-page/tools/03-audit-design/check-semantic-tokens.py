#!/usr/bin/env python3
"""check-semantic-tokens — no raw colors; every visual value is a semantic token.

Reads the design contract (ds.contract.json) so the rule is DATA-DRIVEN, not coded.

Entry: --page-root <dir>. Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "lib"))
from gate import contract, emit, read_all  # noqa: E402

HERE = Path(__file__).resolve().parent


def main() -> int:
    ap = argparse.ArgumentParser(description="Audit raw colors against the design contract.")
    ap.add_argument("--page-root", required=True)
    args = ap.parse_args()
    c = contract(HERE)
    texts = read_all(Path(args.page_root))
    exemptions = {e.upper() for e in c["tokens"]["colorExemptions"]}
    hex_re = re.compile(c["tokens"]["hexPatternForbidden"])
    failures = []
    for p, t in texts.items():
        for m in hex_re.finditer(t):
            if m.group(0).upper() not in exemptions:
                failures.append(f"{p.name}: raw color {m.group(0)} — use a token")
        for pat in c["tokens"]["colorLiteralPatternsForbidden"]:
            if pat in t:
                failures.append(f"{p.name}: raw color function '{pat}' — use a token")
    return emit("semantic-tokens", failures)


if __name__ == "__main__":
    sys.exit(main())
