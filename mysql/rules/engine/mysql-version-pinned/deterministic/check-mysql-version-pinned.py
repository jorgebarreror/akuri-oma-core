#!/usr/bin/env python3
"""GATE for rule: mysql-version-pinned (MySQL).

A `mysql` engine image referenced from a Dockerfile or a compose file must pin a major
version and must never float on `latest`.

- --action=audit : FAIL when a `mysql` image is untagged or tagged `latest`.
- --action=create/fix : report the offenders; FAIL if any remain.
- No `mysql` image referenced : PASS (not applicable).
"""

import argparse
import re
import sys
from pathlib import Path

FROM = re.compile(r"^\s*FROM\s+([^\s]+)", re.IGNORECASE)
IMAGE = re.compile(r"image\s*:\s*['\"]?([^\s'\"]+)", re.IGNORECASE)
SKIP_DIRS = ("node_modules", "dist", ".git", ".neon", "coverage")


def docker_files(root: Path):
    out = []
    for p in root.rglob("*"):
        if not p.is_file() or any(s in p.parts for s in SKIP_DIRS):
            continue
        name = p.name.lower()
        if name.startswith("dockerfile") or p.suffix == ".dockerfile":
            out.append(p)
        elif (name.startswith("docker-compose") or name.startswith("compose")) and p.suffix in (".yml", ".yaml"):
            out.append(p)
    return out


def check_ref(ref: str):
    """Return (repo, tag); a digest pin returns tag '@pin', an untagged image returns None."""
    if "@sha256:" in ref:
        return ref.split("@sha256:")[0], "@pin"
    if ":" in ref:
        repo, tag = ref.rsplit(":", 1)
        return repo, tag
    return ref, None


def offenses(root: Path):
    out = []
    for p in docker_files(root):
        text = p.read_text(encoding="utf-8", errors="ignore")
        refs = []
        for line in text.splitlines():
            m = FROM.match(line)
            if m:
                refs.append(m.group(1))
            for im in IMAGE.finditer(line):
                refs.append(im.group(1))
        for ref in refs:
            repo, tag = check_ref(ref)
            if repo.split("/")[-1].lower() != "mysql":
                continue
            if tag == "@pin":
                continue
            if tag is None:
                out.append((p, ref, "untagged"))
            elif tag.lower() == "latest":
                out.append((p, ref, "latest"))
            elif not re.match(r"^\d", tag):
                out.append((p, ref, "no major version"))
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="a mysql image pins a major version, never latest.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    bad = offenses(root)
    if bad:
        for p, ref, why in bad:
            print(f"FAIL: mysql image {ref!r} is not pinned ({why}) in {p}")
        print(f"FAIL: {len(bad)} unpinned mysql image reference(s)")
        return 1
    print("PASS: no unpinned mysql image reference (pinned major version, not latest)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
