#!/usr/bin/env python3
"""GATE for rule: postgres-version-pinned (Postgres).

A `postgres` container image referenced from a Dockerfile or a compose file must pin a
major version and must not use the `latest` tag.

- --action=audit : FAIL when a `postgres` image is untagged, tagged `latest`, or tagged
  with something that is not a major version.
- --action=create/fix : report the offenders (a human pins the tag); FAIL if any remain.
- When no `postgres` image is referenced the rule is not applicable and PASSES.
"""

import argparse
import re
import sys
from pathlib import Path

SKIP_DIRS = ("node_modules", "dist", ".git", ".neon", "coverage")
FROM = re.compile(r"^\s*FROM\s+(\S+)", re.IGNORECASE | re.MULTILINE)
IMAGE = re.compile(r"^\s*image:\s*[\"']?([^\s\"']+)", re.IGNORECASE | re.MULTILINE)
MAJOR = re.compile(r"^\d")


def image_files(root: Path):
    out = []
    for p in root.rglob("*"):
        if not p.is_file() or any(s in p.parts for s in SKIP_DIRS):
            continue
        name = p.name.lower()
        is_dockerfile = name.startswith("dockerfile") or name.endswith(".dockerfile")
        is_compose = "compose" in name and (name.endswith(".yml") or name.endswith(".yaml"))
        if is_dockerfile or is_compose:
            out.append((p, is_dockerfile))
    return out


def postgres_tag(ref: str):
    """Return (is_postgres, tag). tag is None for a digest pin, "" when untagged."""
    ref = ref.strip().strip("\"'")
    if "@sha256:" in ref:
        return ref.rsplit("/", 1)[-1].startswith("postgres"), None
    last = ref.rsplit("/", 1)[-1]
    if last == "postgres":
        return True, ""
    if last.startswith("postgres:"):
        return True, last.split(":", 1)[1]
    return False, None


def main() -> int:
    ap = argparse.ArgumentParser(description="postgres image pins a major version, never latest")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    refs = []
    for p, is_dockerfile in image_files(root):
        pattern = FROM if is_dockerfile else IMAGE
        try:
            text = p.read_text(encoding="utf-8", errors="ignore")
        except OSError:
            continue
        for m in pattern.finditer(text):
            is_pg, tag = postgres_tag(m.group(1))
            if is_pg:
                refs.append((p, m.group(1), tag))

    if not refs:
        print("PASS: no postgres image referenced; postgres-version-pinned not applicable")
        return 0

    bad = []
    for p, ref, tag in refs:
        if tag is None:
            continue
        if tag == "":
            bad.append((p, ref, "untagged"))
        elif tag == "latest":
            bad.append((p, ref, "tag is latest"))
        elif not MAJOR.match(tag):
            bad.append((p, ref, f"tag {tag!r} is not a major version"))

    if bad:
        for p, ref, why in bad:
            print(f"FAIL: postgres image {ref!r} in {p}: {why}")
        print(f"FAIL: {len(bad)} postgres image(s) not pinned to a major version")
        return 1
    print("PASS: every postgres image pins a major version and is not latest")
    return 0


if __name__ == "__main__":
    sys.exit(main())
