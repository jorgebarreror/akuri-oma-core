#!/usr/bin/env python3
"""GATE for rule: mariadb-version-pinned (MariaDB).

A `mariadb` container image in a Dockerfile or compose file must pin a major version
and must not use the `latest` tag. A bare, untagged `mariadb` reference (implicit
latest) also fails. A digest-pinned reference is accepted.

- --action=audit : FAIL when a mariadb image uses `latest` or an unpinned tag.
- --action=create/fix : report the offenders; FAIL if any remain.
- No mariadb image referenced : PASS (rule not applicable).
"""

import argparse
import re
import sys
from pathlib import Path

IMAGE = re.compile(
    r"(?im)^\s*(?:FROM\s+|image:\s*['\"]?)mariadb(?::([^\s\"'@]+))?(?:@(sha256:[0-9a-fA-F]{12,}))?"
)
SKIP_DIRS = ("node_modules", "dist", ".git", "coverage", "vendor")


def candidate_files(root: Path):
    out = []
    for p in root.rglob("*"):
        if not p.is_file() or any(s in p.parts for s in SKIP_DIRS):
            continue
        name = p.name.lower()
        if name == "dockerfile" or name.startswith("dockerfile.") or name.endswith(".dockerfile"):
            out.append(p)
        elif p.suffix in (".yml", ".yaml"):
            out.append(p)
    return out


def offenses(root: Path):
    out = []
    for p in candidate_files(root):
        try:
            text = p.read_text(encoding="utf-8", errors="ignore")
        except OSError:
            continue
        for m in IMAGE.finditer(text):
            tag, digest = m.group(1), m.group(2)
            if digest:
                continue
            if tag is None:
                out.append((p, "<untagged>"))
            elif tag.lower() == "latest":
                out.append((p, tag))
            elif not re.match(r"^\d", tag):
                out.append((p, tag))
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="A mariadb image pins a major version, never latest.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    bad = offenses(root)
    if bad:
        for p, tag in bad:
            print(f"FAIL: mariadb image tag {tag!r} is not a pinned major version in {p}")
        print(f"FAIL: {len(bad)} unpinned mariadb image reference(s)")
        return 1
    print("PASS: every mariadb image pins a major version (no latest)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
