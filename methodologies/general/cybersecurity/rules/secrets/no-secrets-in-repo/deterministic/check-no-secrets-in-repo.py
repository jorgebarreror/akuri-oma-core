#!/usr/bin/env python3
"""GATE for rule: no-secrets-in-repo (methodology, technology-agnostic).

Scans a repository tree for secret material: private keys, service-account JSON,
and a real-looking .env. One thing in three flavors:
- --action=audit : FAIL if any secret material is found.
- --action=create/fix : nothing is auto-deleted (secrets must be rotated and moved
  out by a human); report the offending files and FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

SKIP_DIRS = {".git", "node_modules", ".venv", "dist", "build", "__pycache__"}
NEEDLES = (
    "-----BEGIN PRIVATE KEY-----",
    "-----BEGIN RSA PRIVATE KEY-----",
    "-----BEGIN OPENSSH PRIVATE KEY-----",
    '"type": "service_account"',
)
ENV_SECRET = re.compile(r"^[A-Z0-9_]*(KEY|SECRET|TOKEN|PASSWORD|PRIVATE)[A-Z0-9_]*=\S{8,}", re.MULTILINE)


def scan(root: Path):
    hits = []
    for p in root.rglob("*"):
        if not p.is_file() or any(s in p.parts for s in SKIP_DIRS):
            continue
        try:
            text = p.read_text(encoding="utf-8", errors="ignore")
        except OSError:
            continue
        if any(n in text for n in NEEDLES) or (p.name == ".env" and ENV_SECRET.search(text)):
            hits.append(p)
    return hits


def main() -> int:
    ap = argparse.ArgumentParser(description="No secrets in the repository (tracked files).")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    hits = scan(root)
    if hits:
        for p in hits:
            print(f"FAIL: secret material: {p}")
        print("FAIL: remove, rotate and move secrets to env/secret-manager")
        return 1
    print("PASS: no secret material found")
    return 0


if __name__ == "__main__":
    sys.exit(main())
