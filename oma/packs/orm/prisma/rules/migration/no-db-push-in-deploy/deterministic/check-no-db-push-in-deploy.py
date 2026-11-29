#!/usr/bin/env python3
"""GATE for rule: no-db-push-in-deploy (Prisma).

`prisma db push` must never appear in a deploy context: it mutates the database
without writing a versioned migration, leaving no history and causing silent drift.
Deploy applies `prisma migrate deploy`.

Deploy contexts are exactly:

  (a) package.json scripts whose name matches deploy|start|migrate|release|
      prestart|heroku-postbuild,
  (b) Dockerfile RUN instructions,
  (c) files under .github/workflows/**.

A `db push` in a script named `db:push` or `dev` is not a deploy context and does
not fail. Comment lines are ignored.

- --action=audit : FAIL listing every deploy context that contains `prisma db push`.
- --action=create/fix : report the offenders; FAIL if any remain.
"""

import argparse
import json
import re
import sys
from pathlib import Path

PUSH = re.compile(r"prisma\s+db\s+push")
DEPLOY_SCRIPT = re.compile(r"(?i)(deploy|start|migrate|release|prestart|heroku-postbuild)")
RUN = re.compile(r"^RUN\b", re.IGNORECASE)
SKIP_DIRS = ("node_modules", "dist", ".git", ".next", ".cache", "coverage")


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


def package_offenders(root: Path):
    for pkg in sorted(root.rglob("package.json")):
        if skipped(pkg, root):
            continue
        try:
            scripts = json.loads(pkg.read_text(encoding="utf-8")).get("scripts", {})
        except (json.JSONDecodeError, OSError):
            continue
        if not isinstance(scripts, dict):
            continue
        for name, command in scripts.items():
            if DEPLOY_SCRIPT.search(str(name)) and isinstance(command, str) and PUSH.search(command):
                yield f"{pkg} scripts.{name}"


def dockerfile_offenders(root: Path):
    for p in sorted(root.rglob("Dockerfile*")):
        if skipped(p, root):
            continue
        for line in instructions(p.read_text(encoding="utf-8", errors="ignore")):
            if RUN.match(line) and PUSH.search(line):
                yield f"{p} RUN instruction"


def workflow_offenders(root: Path):
    workflows = root / ".github" / "workflows"
    if not workflows.is_dir():
        return
    for p in sorted(workflows.rglob("*")):
        if not p.is_file() or skipped(p, root):
            continue
        for line in p.read_text(encoding="utf-8", errors="ignore").splitlines():
            if line.lstrip().startswith("#"):
                continue
            if PUSH.search(line):
                yield f"{p} workflow"
                break


def main() -> int:
    ap = argparse.ArgumentParser(description="no 'prisma db push' in deploy contexts")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    offenders = list(package_offenders(root))
    offenders += list(dockerfile_offenders(root))
    offenders += list(workflow_offenders(root))
    if offenders:
        for where in offenders:
            print(f"FAIL: 'prisma db push' in deploy context {where}")
        print(f"FAIL: {len(offenders)} deploy context(s) use db push")
        return 1
    print("PASS: no 'prisma db push' in deploy contexts")
    return 0


if __name__ == "__main__":
    sys.exit(main())
