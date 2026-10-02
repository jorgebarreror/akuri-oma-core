#!/usr/bin/env python3
"""DETERMINISTIC BUILDER: build-instance — scaffold a Next.js Akuri-OMA instance.

Copies the reference skeleton (`files/`) into a new project directory, NON-DESTRUCTIVELY
(existing files are never overwritten). The skeleton is a starting point: adapt it, do not
fork it.

Usage:
    python3 build-instance.py --out <dir> [--action create|audit|fix]

Exit:
    0 -> PASS
    1 -> FAIL
    2 -> invalid entry condition (skeleton not found)
"""

import argparse
import shutil
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
FILES = HERE / "files"


def audit(out: Path) -> int:
    expected = ("src/app/layout.tsx", "src/app/routes.ts", "src/app/shared/design/index.ts", "tsconfig.json")
    missing = [rel for rel in expected if not (out / rel).exists()]
    if missing:
        for m in missing:
            print(f"FAIL: [build-instance] missing {m}")
        return 1
    print("PASS: [build-instance] instance skeleton present")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description="Scaffold a Next.js Akuri-OMA instance.")
    ap.add_argument("--out", required=True, help="Destination directory.")
    ap.add_argument("--action", default="create", choices=["create", "audit", "fix"])
    args = ap.parse_args()

    out = Path(args.out)
    if args.action == "audit":
        return audit(out) if out.is_dir() else 2

    if not FILES.is_dir():
        print(f"FAIL: skeleton not found: {FILES}")
        return 2

    created = 0
    for src in FILES.rglob("*"):
        if not src.is_file():
            continue
        dest = out / src.relative_to(FILES)
        if dest.exists():
            print(f"SKIP (exists): {dest}")
            continue
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(src, dest)
        created += 1
    print(f"PASS: [build-instance] wrote {created} file(s) into {out}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
