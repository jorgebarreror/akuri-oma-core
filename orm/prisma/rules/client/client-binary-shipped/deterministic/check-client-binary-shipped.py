#!/usr/bin/env python3
"""GATE for rule: client-binary-shipped (Prisma).

A Dockerfile that generates the Prisma client must copy the generated client /
query engine into the FINAL stage, from a PREVIOUS stage. The Next.js standalone
trace can miss the engine, so an explicit `COPY --from=<previous stage>` whose source
contains `.prisma` or `@prisma/client` is required inside the final stage.

A COPY in an intermediate stage does not count. A single-stage Dockerfile cannot
copy from a previous stage and FAILS with that reason. Dockerfiles that never run
`prisma generate` are not applicable and PASS.

- --action=audit : FAIL if a Dockerfile generates the client but the final stage
  never copies it from a previous stage.
- --action=create/fix : report the offenders; FAIL if unresolved.
"""

import argparse
import re
import sys
from pathlib import Path

SKIP_DIRS = ("node_modules", "dist", ".git", ".next")
GENERATE = re.compile(r"prisma\s+generate")
FROM = re.compile(r"^FROM\s+(?:--platform=\S+\s+)?\S+(?:\s+[Aa][Ss]\s+(\S+))?\s*$")
COPY = re.compile(r"^COPY\s+(.*)$", re.IGNORECASE)
SHIP_MARKERS = (".prisma", "@prisma/client")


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
    """Stages in order, each with its index, lowercased AS name and instructions."""
    out = []
    for ins in instructions(text):
        match = FROM.match(ins)
        if match:
            out.append({"index": len(out), "name": (match.group(1) or "").lower(), "lines": []})
        elif out:
            out[-1]["lines"].append(ins)
    return out


def source_paths(rest: str):
    """Source operands of a COPY (everything but options and the final dest)."""
    tokens = [t for t in rest.split() if not t.startswith("--")]
    return tokens[:-1] if len(tokens) > 1 else []


def ships_from_previous(stage, previous) -> bool:
    refs = {str(s["index"]) for s in previous} | {s["name"] for s in previous if s["name"]}
    for line in stage["lines"]:
        match = COPY.match(line)
        if not match:
            continue
        rest = match.group(1)
        origin = re.search(r"--from=(\S+)", rest)
        if not origin or origin.group(1).lower() not in refs:
            continue
        if any(marker in src.lower() for src in source_paths(rest) for marker in SHIP_MARKERS):
            return True
    return False


def main() -> int:
    ap = argparse.ArgumentParser(description="generated prisma client copied into the final stage")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    checked = 0
    offenders = []
    for p in sorted(root.rglob("Dockerfile*")):
        if skipped(p, root):
            continue
        parsed = stages(p.read_text(encoding="utf-8", errors="ignore"))
        if not any(GENERATE.search(line) for stage in parsed for line in stage["lines"]):
            continue
        checked += 1
        if len(parsed) == 1:
            offenders.append(f"{p}: single-stage Dockerfile; a single stage cannot COPY the "
                             "generated client from a previous stage")
            continue
        final, previous = parsed[-1], parsed[:-1]
        if not ships_from_previous(final, previous):
            offenders.append(f"{p}: final stage '{final['name'] or final['index']}' never COPYs "
                             "the generated client/.prisma engine from a previous stage")

    if checked == 0:
        print("PASS: no Dockerfile generates the prisma client; rule not applicable")
        return 0
    if offenders:
        for o in offenders:
            print(f"FAIL: {o}")
        print(f"FAIL: {len(offenders)} image(s) missing the generated client")
        return 1
    print(f"PASS: {checked} image(s) ship the generated prisma client")
    return 0


if __name__ == "__main__":
    sys.exit(main())
