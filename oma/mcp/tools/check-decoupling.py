#!/usr/bin/env python3
"""Gate: the engine must not name a client.

The A1 metamodel (01-metamodel.md, SECTION 07) says every component
self-describes and is discovered by the single engine, and that adding a
component needs no new engine code (MUST). A project is a component: its
identity belongs to the A2 registry (`03-projects/projects.yaml`), never to
the engine.

This gate fails when `server.py` contains:
  - a closed `RootName = Literal["a1", ...]` enumerating A3 roots,
  - an `A3_FOR_PROJECT`-style hardcoded project map,
  - any project name declared in the A2 registry,
  - an absolute client path (`/mnt/PROJECTS/<anything but 00-AKURI-OMA>`),
  - a machine home path (`/home/<user>`, `/Users/<user>`),
  - a literal A3 root (`a3-<name>`); the template forms `a3-<project>` and
    `a3-{project}` are the decoupled spellings and pass.

Project names are matched on identifiers and whole string/comment tokens, not
as substrings: `web` does not match `website`, `data` does not match
`metadata`, and both spellings of a name (`akuri-market`, `akurimarket`) are
recognized. `--self-test` proves those cases without a registry.

Usage:
    python3 tools/check-decoupling.py [--target server.py] [--json]
    python3 tools/check-decoupling.py --self-test

Exit: 0 PASS, 1 FAIL, 2 the target or the registry could not be read.
"""

from __future__ import annotations

import argparse
import io
import json
import os
import re
import sys
import tokenize
from pathlib import Path

HERE = Path(__file__).resolve().parent
DEFAULT_TARGET = HERE.parent / "server.py"


def a2_tools_dir() -> Path:
    root = os.environ.get("AKURI_ROOT", "/mnt/PROJECTS/00-AKURI-OMA")
    a2 = Path(os.environ.get("AKURI_OMA_A2_ROOT", f"{root}/oma/specifications"))
    return a2 / "tools"


def project_names(registry_path: Path | None = None) -> list[str]:
    """Registered project names, from an explicit registry or A2's own resolver."""
    if registry_path is not None and registry_path.is_file():
        return _parse_registry(registry_path)
    tools = a2_tools_dir()
    if tools.is_dir():
        if str(tools) not in sys.path:
            sys.path.insert(0, str(tools))
        try:
            import _paths  # type: ignore

            names = sorted(str(n) for n in _paths.load_registry())
            if names:
                return names
        except Exception:
            pass
    # The product ships an example, not a deployment registry.
    for candidate in (
        tools.parent / "03-projects" / "projects.yaml",
        tools.parent / "03-projects" / "projects.example.yaml",
    ):
        if candidate.is_file():
            return _parse_registry(candidate)
    return []


def _parse_registry(path: Path) -> list[str]:
    """The registry's first level under `projects:` (names only)."""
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


def _name_variants(names: list[str]) -> dict[str, str]:
    """Every accepted spelling, lowercased, mapped to the registry spelling."""
    variants: dict[str, str] = {}
    for name in names:
        for spelling in (name, re.sub(r"[^A-Za-z0-9]", "", name)):
            if spelling:
                variants.setdefault(spelling.lower(), name)
    return variants


def find_violations(text: str, names: list[str]) -> list[dict]:
    rows: list[dict] = []
    seen: set[tuple[int, str, str]] = set()
    lines = text.splitlines()

    def add(line_no: int, rule: str, detail: str) -> None:
        key = (line_no, rule, detail)
        if key in seen:
            return
        seen.add(key)
        rows.append({
            "line": line_no,
            "rule": rule,
            "detail": detail,
            "text": lines[line_no - 1].strip()[:120] if 0 < line_no <= len(lines) else "",
        })

    # Token pass: identifiers by `_` segment, strings/comments by whole-token
    # boundary. No substring matching, so short/common names stay usable.
    variants = _name_variants(names)
    boundaries = {
        spelling: re.compile(rf"(?<![A-Za-z0-9]){re.escape(spelling)}(?![A-Za-z0-9])", re.I)
        for spelling in variants
    }
    try:
        tokens = list(tokenize.generate_tokens(io.StringIO(text).readline))
    except (tokenize.TokenError, IndentationError) as exc:
        return [{
            "line": 0,
            "rule": "tokenize-error",
            "detail": f"cannot tokenize the target: {exc}",
            "text": "",
        }]
    for tok in tokens:
        if tok.type == tokenize.NAME:
            for segment in re.split(r"[^A-Za-z0-9]+", tok.string):
                name = variants.get(segment.lower())
                if name:
                    add(tok.start[0], "client-name", f"registered project name '{name}'")
        elif tok.type != tokenize.NAME:
            for spelling, rx in boundaries.items():
                if rx.search(tok.string):
                    add(
                        tok.start[0],
                        "client-name",
                        f"registered project name '{variants[spelling]}'",
                    )

    # Line pass: structural rules that a token stream does not express.
    for i, line in enumerate(lines, 1):
        if re.search(r"\bRootName\s*=\s*Literal\s*\[", line) and re.search(r"""["']|a3-""", line):
            add(i, "closed-root-enum", "RootName enumerates A3 roots instead of deriving them")
        if "A3_FOR_PROJECT" in line:
            add(i, "hardcoded-project-map", "hardcoded project -> A3 root map")
        if re.search(r"""/mnt/PROJECTS/(?!00-AKURI-OMA(?:[/"'\s]|$))""", line):
            add(i, "client-path", "absolute client path under /mnt/PROJECTS")
        if re.search(r"/(?:home|Users)/[A-Za-z0-9._-]+", line):
            add(i, "machine-path", "absolute machine home path")
        if re.search(r"a3-[A-Za-z0-9]", line):
            add(i, "literal-a3-root", "literal A3 root instead of the a3-<project> template")
    return rows


def self_test() -> int:
    """Prove the matcher on the cases that broke substring matching."""
    cases = [
        ("web only inside a word", 'URL = "https://website.example"', ["web"], False),
        ("web as an identifier segment", "web_root = path", ["web"], True),
        ("data inside metadata", 'x = "metadata"', ["data"], False),
        ("data as a name", "data = 1", ["data"], True),
        ("compact historical spelling", "A3_INVESNETWORK_DEFAULT = 1", ["invesnetwork"], True),
        ("client in a path string", 'p = "/x/INVESNETWORK/repo"', ["invesnetwork"], True),
        ("decoupled template", 'x = f"a3-{project}"', ["invesnetwork"], False),
        ("decoupled placeholder", 'x = "a3-<project>"', ["invesnetwork"], False),
    ]
    failures = []
    for label, source, names, expected in cases:
        hits = [v for v in find_violations(source, names) if v["rule"] == "client-name"]
        if bool(hits) != expected:
            failures.append(f"{label}: expected client-name={expected}, got {bool(hits)}")
    literal = find_violations('x = "a3-invesnetwork"', [])
    if not any(v["rule"] == "literal-a3-root" for v in literal):
        failures.append("literal A3 root was not detected")
    if failures:
        for failure in failures:
            print(f"FAIL self-test: {failure}")
        return 1
    print(f"PASS self-test: {len(cases) + 1} matcher cases")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description="Fail when the engine names a client.")
    ap.add_argument("--target", type=Path, default=DEFAULT_TARGET)
    ap.add_argument("--registry", type=Path)
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--self-test", action="store_true")
    args = ap.parse_args()

    if args.self_test:
        return self_test()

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
