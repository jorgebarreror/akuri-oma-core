#!/usr/bin/env python3
"""Akuri-OMA Design pack — MCP server (stdio).

Exposes the design pack to ANY harness (opencode, hermes, claude, codex…), mirroring
the akuri-oma-angular pattern. It CONSUMES the Impeccable engine as an optional
auxiliary tool; it never vendors it.

Run:  python3 server.py   (needs `mcp[cli]`)
"""
from __future__ import annotations

import ast
import json
import os
import re
import subprocess
import sys
from pathlib import Path
from typing import Annotated

from mcp.server.fastmcp import FastMCP
from pydantic import Field

PACK = Path(__file__).resolve().parent.parent
TECH = "design"
VERSION = "0.1.0"
DETECT = PACK / "rules" / "design" / "design-quality" / "deterministic" / "check-design-quality.py"
TO_ADL = PACK / "tools" / "design-to-adl.py"

server = FastMCP(f"akuri-oma-{TECH}")


def _frontmatter(text: str) -> dict:
    m = re.match(r"^---\n(.*?)\n---", text, re.S)
    out: dict = {}
    if m:
        for ln in m.group(1).splitlines():
            if ":" in ln and not ln.startswith((" ", "-")):
                k, v = ln.split(":", 1)
                out[k.strip()] = v.strip()
    return out


_MANIFEST = _frontmatter((PACK / "pack.yaml").read_text(encoding="utf-8")) if (PACK / "pack.yaml").exists() else {}


def _list(raw: str):
    raw = str(raw or "").strip().strip("[]")
    return [x.strip().strip("'\"") for x in raw.split(",") if x.strip()]


def _rules() -> list[dict]:
    out = []
    for p in sorted((PACK / "rules").rglob("*.md")):
        f = _frontmatter(p.read_text(encoding="utf-8"))
        if str(f.get("doc-type", "")).upper() != "RULE":
            continue
        out.append({"id": p.stem, "category": f.get("category"), "scope": f.get("scope"),
                    "gate": f.get("gate"), "doc": str(p.relative_to(PACK))})
    return out


def _rulesets() -> list[dict]:
    out = []
    for p in sorted((PACK / "rulesets").glob("*.ruleset.md")):
        f = _frontmatter(p.read_text(encoding="utf-8"))
        out.append({"id": p.stem.replace(".ruleset", ""), "applies_to": f.get("applies-to"),
                    "rules": _list(f.get("rules", ""))})
    return out


def design_info() -> dict:
    """The pack manifest and its counts (rules, rulesets)."""
    return {"pack": TECH, "technology": TECH, "version": VERSION, "manifest": _MANIFEST,
            "rules": len(_rules()), "rulesets": len(_rulesets())}


def design_rules() -> list[dict]:
    """The rules the design pack declares (id + category + scope + gate)."""
    return _rules()


def design_rulesets() -> list[dict]:
    """The rulesets the design pack declares."""
    return _rulesets()


def design_select(
    target_kind: Annotated[str, Field(description="Artifact kind: page|component|html.")] = "page",
) -> dict:
    """Select the design rules that apply to an artifact kind."""
    rulesets = [r for r in _rulesets() if r["applies_to"] in ("", target_kind, None)]
    selected = sorted({x for rs in rulesets for x in rs["rules"]})
    return {"technology": TECH, "target_kind": target_kind, "rulesets": [r["id"] for r in rulesets],
            "rules": [r for r in _rules() if r["id"] in selected], "constructor": str(TO_ADL.relative_to(PACK))}


def design_detect(
    path: Annotated[str, Field(description="Absolute path to a file or directory to scan.")],
    json_output: Annotated[bool, Field(description="Return machine-readable JSON.")] = False,
) -> dict:
    """Run the deterministic design-quality detector (own rules + optional Impeccable passthrough)."""
    if not DETECT.exists():
        return {"pass": False, "error": f"detector not found: {DETECT}"}
    args = [sys.executable, str(DETECT), "--action", "audit", "--path", path]
    if json_output:
        args.append("--json")
    proc = subprocess.run(args, capture_output=True, text=True, timeout=180)
    return {"pass": proc.returncode == 0, "exit_code": proc.returncode,
            "output": (proc.stdout + proc.stderr).strip()}


def design_to_adl(
    candidate: Annotated[str, Field(description="Path to a candidate JSON file, or '-' for stdin.")],
    out: Annotated[str, Field(description="Write the ADL sketch here (optional).")] = "",
    data: Annotated[str, Field(description="Write the data layer here (optional).")] = "",
) -> dict:
    """Turn a creative design candidate into an ADL sketch + data (a convertible design element)."""
    if not TO_ADL.exists():
        return {"pass": False, "error": f"design-to-adl not found: {TO_ADL}"}
    args = [sys.executable, str(TO_ADL), "--candidate", candidate]
    if out:
        args += ["--out", out]
    if data:
        args += ["--data", data]
    proc = subprocess.run(args, capture_output=True, text=True, timeout=120)
    return {"pass": proc.returncode == 0, "exit_code": proc.returncode,
            "output": (proc.stdout + proc.stderr).strip()}


server.add_tool(design_info, name="design_info", description="Manifest and counts of the design pack.")
server.add_tool(design_rules, name="design_rules", description="Rules declared by the design pack.")
server.add_tool(design_rulesets, name="design_rulesets", description="Rulesets declared by the design pack.")
server.add_tool(design_select, name="design_select", description="Select design rules for an artifact kind.")
server.add_tool(design_detect, name="design_detect", description="Deterministic design-quality detector.")
server.add_tool(design_to_adl, name="design_to_adl", description="Creative candidate -> ADL sketch + data.")


def main() -> None:
    server.run(transport="stdio")


if __name__ == "__main__":
    main()
