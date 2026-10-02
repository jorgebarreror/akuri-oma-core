#!/usr/bin/env python3
"""check-locate-page — the page exists and is not empty.

Entry: --page-root <dir> (the App Router page directory, e.g. app/<segment>/<page>).
Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "lib"))
from gate import emit  # noqa: E402

PAGE_FILES = ["page.tsx", "page.jsx", "page.ts", "page.js"]


def main() -> int:
    ap = argparse.ArgumentParser(description="Locate a Next.js page.")
    ap.add_argument("--page-root", required=True)
    args = ap.parse_args()
    root = Path(args.page_root)
    failures = []
    if not root.is_dir():
        failures.append(f"page-root not found: {root}")
    else:
        found = next((c for c in PAGE_FILES if (root / c).exists()), None)
        if not found:
            failures.append(f"no page file ({' | '.join(PAGE_FILES)}) in {root}")
        elif (root / found).stat().st_size == 0:
            failures.append(f"{found} is empty")
    return emit("locate-page", failures)


if __name__ == "__main__":
    sys.exit(main())
