#!/usr/bin/env python3
"""GATE for rule: classic-service-owns-data (NestJS classic)."""
import argparse
import sys
from pathlib import Path

DATA = ("@prisma/client", "PrismaService", "$queryRaw", "$executeRaw")
SKIP = {"node_modules", "dist", ".git"}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    bad = []
    for controller in root.rglob("*.controller.ts"):
        if any(part in SKIP for part in controller.parts):
            continue
        text = controller.read_text(encoding="utf-8", errors="ignore")
        if any(token in text for token in DATA):
            bad.append(controller)
    for path in bad:
        print(f"FAIL: controller touches data access: {path}")
    if bad:
        return 1
    print("PASS: controllers do not access data")
    return 0


if __name__ == "__main__":
    sys.exit(main())
