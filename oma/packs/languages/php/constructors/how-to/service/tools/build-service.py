#!/usr/bin/env python3
"""Create a PHP MVC service.

Usage:
    build-service.py --path <repo> --name Reporte [--table reportes]
                     [--dir src/Services] [--force]
Exit: 0 created/skipped ; 1 error
"""

import argparse
import re
import sys
from pathlib import Path


def pascal(value: str) -> str:
    parts = re.split(r"[^A-Za-z0-9]+", value)
    return "".join(p[:1].upper() + p[1:] for p in parts if p)


def snake(value: str) -> str:
    value = re.sub(r"(?<!^)(?=[A-Z])", "_", value).lower()
    value = re.sub(r"[^a-z0-9_]+", "_", value)
    return value.strip("_")


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--path", required=True, help="target repository root")
    ap.add_argument("--name", required=True, help="service name, e.g. Reporte")
    ap.add_argument("--table", default="", help="table name, defaults to snake_case(name)")
    ap.add_argument("--dir", default="src/Services", help="services directory")
    ap.add_argument("--force", action="store_true")
    args = ap.parse_args()

    root = Path(args.path).resolve()
    if not root.is_dir():
        print(f"FAIL: repository not found: {root}")
        return 1

    base = pascal(args.name)
    if base.endswith("Service"):
        base = base[: -len("Service")]
    if not base:
        print("FAIL: empty service name")
        return 1
    class_name = f"{base}Service"
    table = args.table or snake(base)

    out_dir = (root / args.dir).resolve()
    target = out_dir / f"{class_name}.php"
    if target.exists() and not args.force:
        print(f"SKIP: already exists: {target}")
        return 0

    content = f"""<?php
declare(strict_types=1);

namespace Services;

use Config\\Database;
use PDO;

class {class_name}
{{
    private PDO $db;

    public function __construct()
    {{
        $this->db = Database::getConnection();
    }}

    public function findById(int $id): ?array
    {{
        $stmt = $this->db->prepare('SELECT * FROM {table} WHERE id = ? LIMIT 1');
        $stmt->execute([$id]);
        $row = $stmt->fetch();
        return $row === false ? null : $row;
    }}
}}
"""
    out_dir.mkdir(parents=True, exist_ok=True)
    target.write_text(content, encoding="utf-8")
    print(f"PASS: created {target}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
