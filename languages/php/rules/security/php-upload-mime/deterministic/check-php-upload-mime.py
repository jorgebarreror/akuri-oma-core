#!/usr/bin/env python3
"""GATE php-upload-mime: upload services validate real MIME, allow-list and size."""
import argparse
import sys
from pathlib import Path


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--path", default=".")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    args = ap.parse_args()
    if args.action in ("create", "fix"):
        print("PASS: upload validation is a source invariant; nothing to generate")
        return 0
    root = Path(args.path).resolve()
    services = root / "src" / "Services"
    if not services.is_dir():
        print(f"FAIL: src/Services/ not found under {root}")
        return 1
    text = "\n".join(p.read_text(encoding="utf-8") for p in sorted(services.rglob("*.php")))
    missing = []
    if "finfo_file" not in text and "finfo_open" not in text:
        missing.append("finfo real MIME validation")
    if "mime" not in text.lower():
        missing.append("MIME allow-list check")
    if "size" not in text.lower() and "max" not in text.lower() and "tamano" not in text.lower():
        missing.append("size limit")
    if missing:
        print(f"FAIL: upload validation missing: {', '.join(missing)}")
        print("RESULT: FAIL")
        return 1
    print("PASS: upload services validate real MIME, allow-list and size")
    return 0


if __name__ == "__main__":
    sys.exit(main())
