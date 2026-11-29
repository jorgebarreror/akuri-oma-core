#!/usr/bin/env python3
"""Gate: the engine must not name a client.

The A1 metamodel (01-metamodel.md, SECTION 07) says every component
self-describes and is discovered by the single engine, and that adding a
component needs no new engine code (MUST). A project is a component: its
identity belongs to the A2 registry (`03-projects/projects.yaml`), never to
the engine.

This gate fails when `server.py` contains:
  - a closed `RootName = Literal[...]` enumerating A3 roots,
  - an `A3_FOR_PROJECT`-style hardcoded project map,
  - any project name declared in the A2 registry,
  - an absolute client path (`/mnt/PROJECTS/<anything but 00-AKURI-OMA>`),
  - a machine home path (`/home/<user>`, `/Users/<user>`),
  - a literal A3 root (`a3-<name>`); the template forms `a3-<project>` and
    `a3-{project}` are the decoupled spellings and pass.

Usage:
    python3 tools/check-decoupling.py [--target server.py] [--json]

Exit: 0 PASS, 1 FAIL, 2 the target or the registry could not be read.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
DEFAULT_TARGET = HERE.parent / "server.py"


def a2_tools_dir() -> Path:
    root = os.environ.get("AKURI_ROOT", "/mnt/PROJECTS/00-AKURI-OMA")
    a2 = Path(os.environ.get("AKURI_OMA_A2_ROOT", f"{root}/oma/specifications"))
    return a2 / "tools"


def project_names(registry_path: Path | None = None) -> list[str]:
    """Registered project names, from A2's own resolver when available."""
    tools = a2_tools_dir()
    if tools.is_dir():
        if str(tools) not in sys.path:
            sys.path.insert(0, str(tools))
        try:
            import _paths  # type: ignore

            return sorted(str(n) for n in _paths.load_registry())
        except Exception:
            pass
    # Fallback: the registry's first level under `projects:` (names only).
    path = registry_path or (tools.parent / "03-projects" / "projects.yaml")
    if not path.is_file():
        return []
    names, in_projects = [], False
    for raw in path.read_text(encoding="utf-8").splitlines():
        line = raw.split("#", 1)[0].rstrip()
        if not line.strip():
            continue
        if re.match(r"^projects:\s*$", line):
            in_projects = True
            continue
        if in_projects:
            m = re.match(r"^  ([A-Za-z0-9][A-Za-z0-9._-]*):\s*$", line)
            if m:
                names.append(m.group(1))
            elif not line.startswith(" "):
                break
    return sorted(set(names))


def find_violations(text: str, names: list[str]) -> list[dict]:
    rows: list[dict] = []

    def add(line_no: int, rule: str, detail: str, line: str) -> None:
        rows.append({
            "line": line_no,
            "rule": rule,
            "detail": detail,
            "text": line.strip()[:120],
        })

    for i, line in enumerate(text.splitlines(), 1):
        if re.search(r"\bRootName\s*=\s*Literal\s*\[", line):
            add(i, "closed-root-enum", "RootName is a closed Literal enumerating A3 roots", line)
        if "A3_FOR_PROJECT" in line:
            add(i, "hardcoded-project-map", "hardcoded project -> A3 root map", line)
        if re.search(r"""/mnt/PROJECTS/(?!00-AKURI-OMA(?:[/"'\s]|$))""", line):
            add(i, "client-path", "absolute client path under /mnt/PROJECTS", line)
        if re.search(r"/(?:home|Users)/[A-Za-z0-9._-]+", line):
            add(i, "machine-path", "absolute machine home path", line)
        if re.search(r"a3-[A-Za-z0-9]", line):
            add(i, "literal-a3-root", "literal A3 root instead of the a3-<project> template", line)
        low = line.lower()
        for name in names:
            if len(name) >= 4 and name.lower() in low:
                add(i, "client-name", f"registered project name '{name}'", line)
    return rows


def main() -> int:
    ap = argparse.ArgumentParser(description="Fail when the engine names a client.")
    ap.add_argument("--target", type=Path, default=DEFAULT_TARGET)
    ap.add_argument("--registry", type=Path)
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()

    if not args.target.is_file():
        print(f"FAIL check-decoupling: target not found: {args.target}", file=sys.stderr)
        return 2
    names = project_names(args.registry)
    if not names:
        print("FAIL check-decoupling: no project registry could be read", file=sys.stderr)
        return 2

    rows = find_violations(args.target.read_text(encoding="utf-8"), names)
    result = {
        "pass": not rows,
        "target": str(args.target),
        "projects_checked": names,
        "violations": rows,
    }
    if args.json:
        print(json.dumps(result, indent=2, ensure_ascii=False))
    elif rows:
        print(f"FAIL check-decoupling: {len(rows)} violation(s) in {args.target}")
        for r in rows:
            print(f"  {args.target}:{r['line']} [{r['rule']}] {r['detail']} :: {r['text']}")
    else:
        print(
            f"PASS check-decoupling: {args.target.name} names no client "
            f"({len(names)} registered projects)"
        )
    return 0 if not rows else 1


if __name__ == "__main__":
    raise SystemExit(main())
