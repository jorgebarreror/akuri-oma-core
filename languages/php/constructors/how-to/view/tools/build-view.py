#!/usr/bin/env python3
"""Create a server-rendered PHP view.

Usage:
    build-view.py --path <repo> --name index --area reportes
                  [--dir src/Views] [--force]
Exit: 0 created/skipped ; 1 error
"""

import argparse
import re
import sys
from pathlib import Path


def snake(value: str) -> str:
    value = re.sub(r"(?<!^)(?=[A-Z])", "_", value).lower()
    value = re.sub(r"[^a-z0-9_]+", "_", value)
    return value.strip("_")


def title(value: str) -> str:
    return value.replace("_", " ").strip().capitalize()


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--path", required=True, help="target repository root")
    ap.add_argument("--name", required=True, help="view file name, e.g. index")
    ap.add_argument("--area", required=True, help="view area, e.g. reportes")
    ap.add_argument("--dir", default="src/Views", help="views directory")
    ap.add_argument("--force", action="store_true")
    args = ap.parse_args()

    root = Path(args.path).resolve()
    if not root.is_dir():
        print(f"FAIL: repository not found: {root}")
        return 1

    area = snake(args.area)
    name = snake(args.name)
    if not area or not name:
        print("FAIL: area and name are required")
        return 1

    out_dir = (root / args.dir / area).resolve()
    target = out_dir / f"{name}.php"
    if target.exists() and not args.force:
        print(f"SKIP: already exists: {target}")
        return 0

    content = f"""<?php
/** @var string|null $title */
?>
<section class="page">
    <h1><?= e($title ?? '{title(name)}') ?></h1>
</section>
"""
    out_dir.mkdir(parents=True, exist_ok=True)
    target.write_text(content, encoding="utf-8")
    print(f"PASS: created {target}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
