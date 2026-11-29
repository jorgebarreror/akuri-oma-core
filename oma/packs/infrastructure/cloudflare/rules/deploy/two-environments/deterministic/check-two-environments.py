#!/usr/bin/env python3
"""GATE for rule: two-environments (Cloudflare).

Every Cloudflare project declares `dev` and `prod` environments. No committed config
carries a hardcoded secret-like literal (JWT/API/secret/password/token values).

- --action=audit : FAIL if dev/prod are not both declared or a secret literal appears.
- --action=create/fix : report the offenders; FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

SECRET = re.compile(r"(?:secret|password|token|api[_-]?key|private[_-]?key)\s*[=:]\s*[\"'][^\"'\s]{8,}[\"']", re.IGNORECASE)
SKIP_DIRS = ("node_modules", "dist", ".git", ".wrangler", "coverage")


def wrangler_configs(root: Path):
    return [
        p
        for p in root.rglob("wrangler.*")
        if p.name in ("wrangler.toml", "wrangler.jsonc", "wrangler.json")
        and not any(s in p.parts for s in SKIP_DIRS)
    ]


def environments_declared(text: str) -> bool:
    return ("dev" in text) and ("prod" in text)


def main() -> int:
    ap = argparse.ArgumentParser(description="dev/prod environments; no committed secrets")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    cfgs = wrangler_configs(root)
    if not cfgs:
        print(f"FAIL: no wrangler config found under {args.path}")
        return 1

    problems = []
    for p in cfgs:
        text = p.read_text(encoding="utf-8", errors="ignore")
        if not environments_declared(text):
            problems.append(f"{p} does not declare both dev and prod environments")
        for m in SECRET.finditer(text):
            problems.append(f"{p} hardcodes a secret-like literal")
    if problems:
        for msg in problems:
            print(f"FAIL: {msg}")
        return 1
    print(f"PASS: {len(cfgs)} wrangler config(s) declare dev/prod; no committed secrets")
    return 0


if __name__ == "__main__":
    sys.exit(main())
