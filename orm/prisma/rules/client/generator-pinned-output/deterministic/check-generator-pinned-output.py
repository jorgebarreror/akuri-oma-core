#!/usr/bin/env python3
"""GATE for rule: generator-pinned-output (Prisma).

The schema's `generator` block must declare `provider` AND `output`, and the
manifest that owns the schema (the nearest package.json that declares prisma,
walking up from the schema directory) must pin `prisma` and `@prisma/client` to
EXACT versions. This keeps the generated client reproducible across machines.

- --action=audit : FAIL when no schema is found, no manifest declares prisma, the
  generator block lacks provider/output, or a prisma version is not exact.
- --action=create/fix : report the offenders; FAIL if any remain.
"""

import argparse
import json
import re
import sys
from pathlib import Path

GENERATOR = re.compile(r"generator\s+\w+\s*\{(.*?)\}", re.DOTALL)
PROVIDER = re.compile(r"^\s*provider\s*=", re.MULTILINE)
OUTPUT = re.compile(r"^\s*output\s*=", re.MULTILINE)
DEP_KEYS = ("dependencies", "devDependencies")
PRISMA_DEPS = ("prisma", "@prisma/client")
SKIP_DIRS = ("node_modules", "dist", ".git", ".next", "coverage")
MAX_DEPTH = 5


def find_schema(root: Path):
    preferred = root / "prisma" / "schema.prisma"
    if preferred.is_file():
        return preferred
    candidates = []
    for p in root.rglob("schema.prisma"):
        rel = p.relative_to(root)
        if any(s in rel.parts for s in SKIP_DIRS):
            continue
        if len(rel.parts) - 1 <= MAX_DEPTH and p.is_file():
            candidates.append(p)
    if candidates:
        return sorted(candidates, key=lambda p: p.relative_to(root).as_posix())[0]
    return None


def read_deps(pkg: Path):
    try:
        data = json.loads(pkg.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return None
    deps = {}
    for key in DEP_KEYS:
        deps.update(data.get(key, {}) or {})
    return deps


def declares_prisma(pkg: Path) -> bool:
    deps = read_deps(pkg)
    return bool(deps) and any(name in deps for name in PRISMA_DEPS)


def find_manifest(schema: Path, root: Path):
    for parent in [schema.parent, *schema.parent.parents]:
        pkg = parent / "package.json"
        if pkg.is_file() and declares_prisma(pkg):
            return pkg
    fallback = root / "package.json"
    if fallback.is_file() and declares_prisma(fallback):
        return fallback
    return None


def is_exact(version) -> bool:
    if not isinstance(version, str):
        return False
    v = version.strip()
    if not v or v == "latest" or v == "*":
        return False
    if any(v.startswith(p) for p in ("^", "~", "*", ">", "<", "=")):
        return False
    if "workspace:" in v or "||" in v or ":" in v:
        return False
    return True


def main() -> int:
    ap = argparse.ArgumentParser(description="generator declares provider+output; prisma pinned exactly")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    schema = find_schema(root)
    if schema is None:
        print(f"FAIL: no schema.prisma found under {args.path}")
        return 1

    offenders = []
    text = schema.read_text(encoding="utf-8", errors="ignore")
    blocks = list(GENERATOR.finditer(text))
    if not blocks:
        offenders.append(f"{schema}: no generator block")
    for m in blocks:
        body = m.group(1)
        body_start = m.start(1)
        if not PROVIDER.search(body):
            line = text.count("\n", 0, m.start()) + 1
            offenders.append(f"{schema}:{line}: generator block without provider")
        om = OUTPUT.search(body)
        if not om:
            line = text.count("\n", 0, body_start) + 1
            offenders.append(f"{schema}:{line}: generator block without output")
        elif not re.search(r"output\s*=\s*\"[^\"]+\"", body):
            line = text.count("\n", 0, body_start + om.start()) + 1
            offenders.append(f"{schema}:{line}: generator output is not a non-empty string")

    manifest = find_manifest(schema, root)
    if manifest is None:
        print(f"FAIL: no manifest declares prisma (nearest package.json to {schema})")
        for o in offenders:
            print(f"FAIL: {o}")
        return 1

    deps = read_deps(manifest)
    if deps is None:
        offenders.append(f"{manifest}: invalid JSON")
    else:
        for name in PRISMA_DEPS:
            if name not in deps:
                offenders.append(f"{manifest}: '{name}' not declared")
            elif not is_exact(deps[name]):
                offenders.append(
                    f"{manifest}: '{name}' is not pinned to an exact version ({deps[name]!r})"
                )

    if offenders:
        for o in offenders:
            print(f"FAIL: {o}")
        print(f"FAIL: {len(offenders)} generator/pin offense(s)")
        return 1
    print(f"PASS: {schema.name} declares provider and output; {manifest} pins prisma exactly")
    return 0


if __name__ == "__main__":
    sys.exit(main())
