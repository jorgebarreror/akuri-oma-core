#!/usr/bin/env python3
"""Create a PHP MVC controller.

Usage:
    build-controller.py --path <repo> --name Reporte [--area reportes]
                        [--dir src/Controllers] [--force]
Exit: 0 created/skipped ; 1 error
"""

import argparse
import re
import sys
from pathlib import Path


def pascal(value: str) -> str:
    parts = re.split(r"[^A-Za-z0-9]+", value)
    return "".join(p[:1].upper() + p[1:] for p in parts if p)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--path", required=True, help="target repository root")
    ap.add_argument("--name", required=True, help="controller name, e.g. Reporte")
    ap.add_argument("--area", default="", help="view area, defaults to snake_case(name)")
    ap.add_argument("--dir", default="src/Controllers", help="controllers directory")
    ap.add_argument("--force", action="store_true")
    args = ap.parse_args()

    root = Path(args.path).resolve()
    if not root.is_dir():
        print(f"FAIL: repository not found: {root}")
        return 1

    base = pascal(args.name)
    if base.endswith("Controller"):
        base = base[: -len("Controller")]
    if not base:
        print("FAIL: empty controller name")
        return 1
    class_name = f"{base}Controller"
    area = args.area or re.sub(r"(?<!^)(?=[A-Z])", "_", base).lower()
    view = f"{area}/index"

    out_dir = (root / args.dir).resolve()
    target = out_dir / f"{class_name}.php"
    if target.exists() and not args.force:
        print(f"SKIP: already exists: {target}")
        return 0

    content = f"""<?php
declare(strict_types=1);

namespace Controllers;

use Core\\Request;
use Core\\View;

class {class_name}
{{
    public function __construct()
    {{
    }}

    public function index(Request $request): void
    {{
        View::render('{view}', [
            'title' => '{base}',
        ]);
    }}
}}
"""
    out_dir.mkdir(parents=True, exist_ok=True)
    target.write_text(content, encoding="utf-8")
    print(f"PASS: created {target}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
