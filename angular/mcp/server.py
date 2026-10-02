#!/usr/bin/env python3
"""MCP provider for a technology PACK (generic; one per pack).

It reads the pack it lives in (its parent folder) and exposes the pack's capabilities
as MCP tools, namespaced by technology to avoid collisions:

  <tech>_info       the pack manifest + counts
  <tech>_rules      the pack's rules (id, doc, gate)
  <tech>_rulesets   the pack's rulesets
  <tech>_select     rules + constructor + patterns for a target kind
  <tech>_construct  invoke the pack's constructor (how-to build) with declared args

Standalone: any MCP host can mount this provider and get the technology's tools only.
Run: <python with mcp[cli]> server.py   (stdio)
"""

from __future__ import annotations

import json
import re
import subprocess
from pathlib import Path
from typing import Annotated

from mcp.server.mcpserver import MCPServer
from pydantic import Field

PACK = Path(__file__).resolve().parent.parent


def _frontmatter(text: str) -> dict:
    if not text.startswith("---\n"):
        return {}
    end = text.find("\n---", 4)
    if end == -1:
        return {}
    out = {}
    for line in text[4:end].splitlines():
        m = re.match(r"^([A-Za-z0-9_-]+):\s*(.*)$", line)
        if m:
            out[m.group(1)] = m.group(2).strip()
    return out


def _list(raw: str):
    raw = raw.strip()
    if raw.startswith("[") and raw.endswith("]"):
        raw = raw[1:-1]
    return [x.strip() for x in re.split(r"[,\s]+", raw) if x.strip()]


_MANIFEST = _frontmatter((PACK / "pack.yaml").read_text(encoding="utf-8")) if (PACK / "pack.yaml").exists() else {}
TECH = _MANIFEST.get("technology") or PACK.name
VERSION = _MANIFEST.get("version", "0.0.0")

server = MCPServer(f"akuri-oma-{TECH}")


def _rules() -> list[dict]:
    out = []
    for p in sorted(PACK.glob("rules/**/*.md")):
        f = _frontmatter(p.read_text(encoding="utf-8"))
        if f.get("doc-type") == "RULE":
            gate = f.get("gate")
            out.append({"id": p.stem, "doc": str(p.relative_to(PACK)),
                        "gate": str((p.parent / gate).relative_to(PACK)) if gate else None,
                        "category": f.get("category")})
    return out


def _rulesets() -> list[dict]:
    out = []
    for p in sorted((PACK / "rulesets").glob("*.ruleset.md")):
        f = _frontmatter(p.read_text(encoding="utf-8"))
        out.append({"id": p.stem.replace(".ruleset", ""), "applies_to": f.get("applies-to"),
                    "rules": _list(f.get("rules", "")), "doc": str(p.relative_to(PACK))})
    return out


def _constructor(target_kind: str):
    pattern = re.compile(rf"create-{re.escape(target_kind)}")
    declared = (_MANIFEST.get(f"constructor-{target_kind}") or "").strip()
    roots = [PACK / declared] if declared else [PACK]
    for base in roots:
        for barrel in sorted(base.glob("**/how-to/barrel.yaml")):
            lines = barrel.read_text(encoding="utf-8").splitlines()
            for i, ln in enumerate(lines):
                if pattern.search(ln) and ln.rstrip().endswith(":"):
                    doc = build = None
                    for l2 in lines[i + 1:i + 4]:
                        m = re.match(r"\s+doc:\s*(\S+)", l2)
                        if m:
                            doc = str((barrel.parent / m.group(1)).resolve())
                        m = re.match(r"\s+build:\s*(\S+)", l2)
                        if m:
                            build = str((barrel.parent / m.group(1)).resolve())
                    return {"howto": doc, "build": build, "module": str(barrel.parent.parent)}
    return None


def _patterns():
    out = []
    for d in sorted(PACK.glob("**/*pattern*")):
        if d.is_dir() and (d / "README.md").exists():
            out += [str(p.relative_to(PACK)) for p in sorted(d.rglob("*.md")) if p.name != "README.md"]
    return out


def tech_info() -> dict:
    """The pack manifest and its counts (rules, rulesets, constructors, patterns)."""
    return {"pack": PACK.name, "technology": TECH, "version": VERSION, "manifest": _MANIFEST,
            "rules": len(_rules()), "rulesets": len(_rulesets()), "patterns": len(_patterns())}


def tech_rules() -> list[dict]:
    """The rules this pack declares (each with its document and gate)."""
    return _rules()


def tech_rulesets() -> list[dict]:
    """The named rulesets (selections of rules) this pack declares."""
    return _rulesets()


def tech_select(
    target_kind: Annotated[str, Field(description="Artifact kind, e.g. 'page', 'module', 'layout'.")] = "page",
) -> dict:
    """Select this pack's rules + constructor + patterns for an artifact kind."""
    rulesets = [r for r in _rulesets() if r["applies_to"] in ("", target_kind, None)]
    rules = []
    for rs in rulesets:
        rules += rs["rules"]
    seen, ordered = set(), []
    for r in rules:
        if r not in seen:
            seen.add(r)
            ordered.append(r)
    return {"technology": TECH, "target_kind": target_kind, "rulesets": [r["id"] for r in rulesets],
            "rules": ordered, "constructor": _constructor(target_kind), "patterns": _patterns()}


def tech_construct(
    target_kind: Annotated[str, Field(description="Artifact kind to build, e.g. 'page'.")] = "page",
    build_args: Annotated[list[str], Field(description="The constructor's own flags, e.g. ['--page-dir','/abs','--page','orders-list','--layout','main','--route','/main/x/y','--action','create'].")] = [],
) -> dict:
    """Invoke this pack's constructor (the how-to build) with the declared arguments."""
    ctor = _constructor(target_kind)
    if not ctor or not ctor["build"]:
        return {"pass": False, "error": f"no create-{target_kind} constructor in pack {TECH}"}
    ts_node = Path(ctor["module"]) / "node_modules" / ".bin" / "ts-node"
    runner = [str(ts_node)] if ts_node.exists() else ["npx", "ts-node"]
    cmd = runner + [ctor["build"]] + list(build_args)
    proc = subprocess.run(cmd, cwd=str(Path(ctor["build"]).parent), capture_output=True, text=True, timeout=180)
    return {"pass": proc.returncode == 0, "exit_code": proc.returncode,
            "output": (proc.stdout + proc.stderr).strip(), "argv": cmd}


server.add_tool(tech_info, name=f"{TECH}_info",
                description=f"Manifest and counts of the {TECH} pack.")
server.add_tool(tech_rules, name=f"{TECH}_rules",
                description=f"The rules declared by the {TECH} pack (id + doc + gate).")
server.add_tool(tech_rulesets, name=f"{TECH}_rulesets",
                description=f"The rulesets declared by the {TECH} pack.")
server.add_tool(tech_select, name=f"{TECH}_select",
                description=f"Select the {TECH} rules + constructor + patterns for an artifact kind.")
server.add_tool(tech_construct, name=f"{TECH}_construct",
                description=f"Invoke the {TECH} constructor (how-to build) with declared args.")


def main() -> None:
    server.run(transport="stdio")


if __name__ == "__main__":
    main()
