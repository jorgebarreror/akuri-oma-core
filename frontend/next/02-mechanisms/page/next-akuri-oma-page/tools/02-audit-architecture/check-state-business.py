#!/usr/bin/env python3
"""check-state-business — the data layer is typed by the contract (the seam).

Where a `<page>.data.ts` exists, a `<page>.contract.ts` MUST exist and the data layer
MUST reference it (its return types come from the seam). Entry: --page-root <dir>.
Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "lib"))
from gate import emit  # noqa: E402


def main() -> int:
    ap = argparse.ArgumentParser(description="The data layer is typed by the contract.")
    ap.add_argument("--page-root", required=True)
    args = ap.parse_args()
    root = Path(args.page_root)
    failures = []
    data = list(root.rglob("*.data.ts"))
    contracts = list(root.rglob("*.contract.ts")) + list(root.rglob("*.contract.tsx"))
    if data and not contracts:
        failures.append("a data layer exists but no <page>.contract.ts (the seam is missing)")
    for p in data:
        text = p.read_text(encoding="utf-8", errors="ignore")
        if "contract" not in text:
            failures.append(f"{p.name}: the data layer does not reference its contract")
    return emit("state-business", failures)


if __name__ == "__main__":
    sys.exit(main())
