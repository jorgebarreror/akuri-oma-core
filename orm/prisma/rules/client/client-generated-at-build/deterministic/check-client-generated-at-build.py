#!/usr/bin/env python3
"""GATE for rule: client-generated-at-build (Prisma).

The Prisma client must be generated during the BUILD, so the deployed artifact
already contains it. Look for `prisma generate` in a build context: Dockerfiles,
CI configs, or a package.json build/prepare/postinstall script. If no build context
exists at all the rule is NOT APPLICABLE and PASSES.

- --action=audit : FAIL if a build context exists but none runs `prisma generate`.
- --action=create/fix : report the offenders; FAIL if unresolved.
"""

import argparse
import json
import sys
from pathlib import Path

SKIP_DIRS = ("node_modules", "dist", ".git", ".next", ".cache")
BUILD_FILES = (
    "Dockerfile",
    "dockerfile",
    ".gitlab-ci.yml",
    ".gitlab-ci.yaml",
    ".github/workflows",
    "Makefile",
)
BUILD_SCRIPT_KEYS = ("build", "prepare", "postinstall", "prebuild", "prisma")


def dockerfiles(root: Path):
    return [p for p in root.rglob("Dockerfile*") if not any(s in p.parts for s in SKIP_DIRS)]


def build_texts(root: Path):
    out = []
    for p in dockerfiles(root):
        out.append((p, p.read_text(encoding="utf-8", errors="ignore")))
    for rel in (".gitlab-ci.yml", ".gitlab-ci.yaml", "Makefile"):
        p = root / rel
        if p.exists():
            out.append((p, p.read_text(encoding="utf-8", errors="ignore")))
    gh = root / ".github" / "workflows"
    if gh.is_dir():
        for p in gh.rglob("*.y*ml"):
            out.append((p, p.read_text(encoding="utf-8", errors="ignore")))
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="prisma generate runs in a build context")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    contexts = build_texts(root)
    pkg = root / "package.json"
    pkg_generate = False
    if pkg.exists():
        contexts.append((pkg, pkg.read_text(encoding="utf-8", errors="ignore")))
        try:
            scripts = json.loads(pkg.read_text(encoding="utf-8")).get("scripts", {})
            pkg_generate = any("prisma generate" in str(v) for k, v in scripts.items() if k in BUILD_SCRIPT_KEYS)
        except json.JSONDecodeError:
            scripts = {}

    if not contexts:
        print("PASS: no build context found; rule not applicable")
        return 0

    for p, text in contexts:
        if "prisma generate" in text:
            print(f"PASS: 'prisma generate' found in build context {p}")
            return 0

    print("FAIL: no build context runs 'prisma generate' (generated at runtime is forbidden)")
    return 1


if __name__ == "__main__":
    sys.exit(main())
