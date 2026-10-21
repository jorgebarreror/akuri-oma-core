#!/usr/bin/env python3
"""check-shared-barrel — a shared folder exposes an index barrel.

Where `shared/` or `lib/` exists at the module root, it must expose an `index.ts`.
Entry: --module-root <dir>. Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import sys
from pathlib import Path


def main() -> int:
    ap = argparse.ArgumentParser(description="A shared folder exposes a barrel.")
    ap.add_argument("--module-root", required=True)
    args = ap.parse_args()
    root = Path(args.module_root)
    if not root.is_dir():
        print(f"FAIL: [shared-barrel] module-root not found: {root}")
        return 1
    failures = []
    for name in ("shared", "lib"):
        d = root / name
        if d.is_dir() and not (d / "index.ts").exists() and not (d / "index.tsx").exists():
            failures.append(f"{name}/ has no index.ts (barrel)")
    if failures:
        for f in failures:
            print(f"FAIL: [shared-barrel] {f}")
        return 1
    print("PASS: [shared-barrel] ok")
    return 0


if __name__ == "__main__":
    sys.exit(main())
