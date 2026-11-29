#!/usr/bin/env python3
"""GATE for rule: client-generated-at-build (Prisma).

`prisma generate` must run in a build context, so the deployed artifact already
carries the generated client. A build context is either:

  (a) a package.json script named build, prebuild, prepare, postinstall or
      prestart, or
  (b) a Dockerfile RUN instruction inside a build stage (an intermediate stage,
      or a stage whose name contains "build").

A `prisma generate` in `dev`, `test` or any other script does NOT count.

- --action=audit : FAIL if no build context runs `prisma generate`.
- --action=create/fix : report the offenders; FAIL if unresolved.
"""

import argparse
import json
import re
import sys
from pathlib import Path

SKIP_DIRS = ("node_modules", "dist", ".git", ".next", ".cache", "coverage")
BUILD_SCRIPTS = ("build", "prebuild", "prepare", "postinstall", "prestart")
GENERATE = re.compile(r"prisma\s+generate")
FROM = re.compile(r"^FROM\s+(?:--platform=\S+\s+)?\S+(?:\s+[Aa][Ss]\s+(\S+))?\s*$")
RUN = re.compile(r"^RUN\b", re.IGNORECASE)


def skipped(path: Path, root: Path) -> bool:
    return any(part in SKIP_DIRS for part in path.relative_to(root).parts)


def instructions(text: str):
    """Dockerfile instructions with backslash continuations joined."""
    out, buf = [], ""
    for raw in text.splitlines():
        line = raw.rstrip()
        if not buf and (not line.strip() or line.lstrip().startswith("#")):
            continue
        continued = line.endswith("\\")
        buf += " " + (line[:-1] if continued else line)
        if not continued:
            out.append(" ".join(buf.split()))
            buf = ""
    if buf:
        out.append(" ".join(buf.split()))
    return out


def stages(text: str):
    """Stages in order; each holds its name (lowercased) and its instructions."""
    out = []
    for ins in instructions(text):
        match = FROM.match(ins)
        if match:
            out.append({"name": (match.group(1) or "").lower(), "lines": []})
        elif out:
            out[-1]["lines"].append(ins)
    return out


def build_contexts(root: Path):
    """Yield (label, text) for every Dockerfile build stage and build script."""
    for pkg in sorted(root.rglob("package.json")):
        if skipped(pkg, root):
            continue
        try:
            scripts = json.loads(pkg.read_text(encoding="utf-8")).get("scripts", {})
        except (json.JSONDecodeError, OSError):
            continue
        if not isinstance(scripts, dict):
            continue
        for name in BUILD_SCRIPTS:
            command = scripts.get(name)
            if isinstance(command, str):
                yield f"{pkg} scripts.{name}", command

    for dockerfile in sorted(root.rglob("Dockerfile*")):
        if skipped(dockerfile, root):
            continue
        parsed = stages(dockerfile.read_text(encoding="utf-8", errors="ignore"))
        last = len(parsed) - 1
        for index, stage in enumerate(parsed):
            if index != last or "build" in stage["name"]:
                yield f"{dockerfile} stage '{stage['name'] or index}'", "\n".join(
                    line for line in stage["lines"] if RUN.match(line)
                )


def main() -> int:
    ap = argparse.ArgumentParser(description="prisma generate runs in a build context")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    for label, text in build_contexts(root):
        if GENERATE.search(text):
            print(f"PASS: 'prisma generate' in build context {label}")
            return 0

    print("FAIL: no build script and no build-stage Dockerfile RUN runs 'prisma generate'"
          " (generate in dev/test/deploy is forbidden)")
    return 1


if __name__ == "__main__":
    sys.exit(main())
