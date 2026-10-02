"""Shared pack resolution for the A2 tools.

A technology PACK is a self-contained knowledge artifact holding a domain's
rules/rulesets/constructors/patterns/design-system + gates, self-described by its
`pack.yaml`. Packs live as subfolders of `akuri-packs/` (the bundled plugin registry)
and are discovered by globbing `*/pack.yaml` — adding a pack is adding a folder, with
zero engine changes. A2 declares WHICH pack + version a technology uses
(`02-technologies/<tech>/pack.yaml` with a `path`). External pack roots can be added
via `AKURI_PACKS_PATH` (colon-separated). These helpers locate the packs and
enumerate every root the tools must search.
"""

import os
import re
from pathlib import Path

# The A2 registry root: these tools read A2's 03-projects/02-technologies. Env-overridable.
REPO = Path(os.environ.get("AKURI_OMA_A2_ROOT", "/mnt/PROJECTS/00-AKURI-OMA/akuri-oma-specifications"))

# Imported lazily to avoid a cycle: _akuri depends only on Path.
from _akuri import all_akuri_roots  # noqa: E402

PACKS_REPO = REPO.parent / "akuri-packs"


def _pack_path_from_ref(ref: Path):
    if not ref.exists():
        return None
    for line in ref.read_text(encoding="utf-8").splitlines():
        m = re.match(r"^path:\s*(.+)$", line)
        if m:
            return Path(m.group(1).strip())
    return None


def _pack_roots() -> list[Path]:
    """Every pack source: the bundled `akuri-packs/` + AKURI_PACKS_PATH external roots."""
    roots = [PACKS_REPO]
    env = os.environ.get("AKURI_PACKS_PATH", "")
    for p in env.split(":") if env else []:
        root = Path(p)
        if root.is_dir() and root not in roots:
            roots.append(root)
    return roots


def pack_dir(technology: str) -> Path:
    """Locate a technology pack: via the A2 declaration, else <pack-root>/<technology>."""
    ref = REPO / "02-technologies" / technology / "pack.yaml"
    declared = _pack_path_from_ref(ref)
    if declared and declared.exists():
        return declared
    for root in _pack_roots():
        cand = root / technology
        if cand.is_dir():
            return cand
    return PACKS_REPO / technology


def search_dirs():
    """Every root a rule/ruleset may live in: A2 itself + every pack in every pack root +
    every project's local `.akuri` root (LOCAL_FIRST)."""
    out = [REPO]
    for root in _pack_roots():
        for d in sorted(root.glob("*/pack.yaml")):
            if d.parent not in out:
                out.append(d.parent)
    for root in all_akuri_roots():
        if root not in out:
            out.append(root)
    return out
