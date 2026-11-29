#!/usr/bin/env python3
"""MCP provider for the akuri-oma-documentation pack (stdio).

Exposes the pack's deterministic machinery as portable MCP tools, namespaced `doc_*`:
  doc_version    pack manifest + version
  doc_roots      declared roots (pack, default corpus, ADL and pseudocode engines)
  doc_discover   list epics/transversals + the project's local rules under a corpus
  doc_check      run the deterministic gates (check-epic / check-transversal) -> PASS/FAIL
  doc_plan       build the construction panorama (layer by layer) from a transversal
  doc_build      scaffold an epic or a transversal
  doc_audit      audit doc<->code references against an A3 repo

It does NOT reimplement the methodology: it runs the real gates in `tools/` and returns
the authoritative PASS/FAIL (model proposes, tool guarantees). Local rules of each
project compose over the base norms inside the gates; nothing is imposed.
"""

from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path
from typing import Annotated

from mcp.server.mcpserver import MCPServer
from pydantic import Field

PACK = Path(__file__).resolve().parent.parent
TOOLS = PACK / "tools"
ADL_BIN = Path("/mnt/PROJECTS/00-AKURI-OMA/oma/languages/adl/bin/adl.mjs")
PSEUDO_BIN = Path("/mnt/PROJECTS/00-AKURI-OMA/oma/languages/pseudocode/bin/oma.mjs")
MANIFEST = (PACK / "pack.yaml").read_text(encoding="utf-8") if (PACK / "pack.yaml").exists() else ""
VERSION = "0.1.0"

server = MCPServer("akuri-oma-documentation")


def _run(script: str, argv: list[str], cwd: Path | None = None) -> dict:
    cmd = [sys.executable, str(TOOLS / script)] + argv
    try:
        proc = subprocess.run(cmd, cwd=str(cwd or PACK), capture_output=True, text=True, timeout=180)
    except subprocess.TimeoutExpired:
        return {"pass": False, "exit_code": 124, "output": "TIMEOUT", "argv": cmd}
    return {"pass": proc.returncode == 0, "exit_code": proc.returncode,
            "output": (proc.stdout + proc.stderr).strip(), "argv": cmd}


def doc_version() -> dict:
    """The pack manifest and its version."""
    return {"pack": "documentation", "version": VERSION,
            "manifest": MANIFEST.splitlines()[0:12]}


def doc_roots(
    corpus: Annotated[str, Field(description="Optional corpus root (default: the pack's examples/pachapp/.akuri/docs).")] = "",
) -> dict:
    """The declared roots: this pack, a default corpus, and the engines it consumes."""
    default_corpus = str(PACK / "examples" / "pachapp" / ".akuri" / "docs")
    return {
        "pack": str(PACK),
        "tools": str(TOOLS),
        "corpus": corpus or default_corpus,
        "adl-engine": str(ADL_BIN) if ADL_BIN.exists() else None,
        "pseudocode-engine": str(PSEUDO_BIN) if PSEUDO_BIN.exists() else None,
    }


def doc_discover(
    root: Annotated[str, Field(description="Corpus root to scan.")],
) -> dict:
    """Discover the epics, their transversals and the project's local rules."""
    if not (Path(root) / "epics").is_dir() and not Path(root).is_dir():
        return {"pass": False, "output": f"corpus root not found: {root}"}
    return _run("discover-corpus.py", ["--root", root, "--json"])


def doc_check(
    kind: Annotated[str, Field(description="'epic' or 'transversal'.")],
    path: Annotated[str, Field(description="Epic slug (with root) or transversal file path.")],
    root: Annotated[str, Field(description="Corpus root (required for kind=epic).")] = "",
    action: Annotated[str, Field(description="create | audit | fix.")] = "audit",
) -> dict:
    """Run the deterministic gate (check-epic or check-transversal) and return PASS/FAIL."""
    if kind == "transversal":
        return _run("check-transversal.py", ["--path", path, "--action", action])
    if not root:
        return {"pass": False, "exit_code": 2, "output": "kind=epic requires --root (corpus root)"}
    return _run("check-epic.py", ["--root", root, "--epic", path, "--action", action])


def doc_plan(
    path: Annotated[str, Field(description="Transversal document path.")],
) -> dict:
    """Build the construction panorama (what to build per layer) from a transversal."""
    return _run("plan-transversal.py", ["--path", path, "--json"])


def doc_build(
    kind: Annotated[str, Field(description="'epic' or 'transversal' to scaffold.")],
    root: Annotated[str, Field(description="Corpus root.")],
    epic: Annotated[str, Field(description="Epic slug.")],
    project: Annotated[str, Field(description="Project slug.")] = "",
    transversal: Annotated[str, Field(description="Transversal slug (kind=transversal).")] = "",
    transversals: Annotated[str, Field(description="Comma-separated slugs (kind=epic).")] = "",
    title: Annotated[str, Field(description="Optional human title.")] = "",
    force: Annotated[bool, Field(description="Overwrite existing files.")] = False,
) -> dict:
    """Scaffold an epic (index + transversals) or a single transversal from the templates."""
    argv = ["--root", root, "--epic", epic, "--project", project or epic, "--force"] if force \
        else ["--root", root, "--epic", epic, "--project", project or epic]
    if kind == "transversal":
        argv = argv[:6] + ["--transversal", transversal]
        if title:
            argv += ["--title", title]
        return _run("build-epic.py", ["transversal"] + argv)
    if transversals:
        argv += ["--transversals", transversals]
    if title:
        argv += ["--title", title]
    return _run("build-epic.py", ["epic"] + argv)


def doc_audit(
    path: Annotated[str, Field(description="Transversal document path.")],
    repo: Annotated[str, Field(description="A3 repository root to audit against.")],
    src: Annotated[str, Field(description="Optional relative source dir (default repo root).")] = "",
) -> dict:
    """Audit the doc's routes/models references against the A3 codebase."""
    argv = ["--path", path, "--repo", repo, "--json"]
    if src:
        argv += ["--src", src]
    return _run("audit-doc.py", argv)


server.add_tool(doc_version, name="doc_version",
                description="The akuri-oma-documentation pack manifest and version.")
server.add_tool(doc_roots, name="doc_roots",
                description="Declared roots: pack, tools, corpus, and the ADL/pseudocode engines.")
server.add_tool(doc_discover, name="doc_discover",
                description="Discover epics, transversals and the project's local rules under a corpus.")
server.add_tool(doc_check, name="doc_check",
                description="Run the deterministic gate (epic or transversal) over a functional document -> PASS/FAIL.")
server.add_tool(doc_plan, name="doc_plan",
                description="Build the construction panorama (per layer) from a transversal document.")
server.add_tool(doc_build, name="doc_build",
                description="Scaffold an epic (index + transversals) or a transversal from the templates.")
server.add_tool(doc_audit, name="doc_audit",
                description="Audit a transversal's routes/models references against an A3 repo.")


def main() -> None:
    server.run(transport="stdio")


if __name__ == "__main__":
    main()