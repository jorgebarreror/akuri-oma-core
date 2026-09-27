"""Shared pack resolution for the A2 tools.

A technology PACK is a self-contained artifact (akuri-oma-<tech>) holding the
technology's rules/rulesets/constructors/patterns/design-system + gates. A2 declares
WHICH pack + version a technology uses (02-technologies/<tech>/pack.yaml with a `path`).
These helpers locate the packs and enumerate every root the tools must search.
"""

import re
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent


def _pack_path_from_ref(ref: Path):
    if not ref.exists():
        return None
    for line in ref.read_text(encoding="utf-8").splitlines():
        m = re.match(r"^path:\s*(.+)$", line)
        if m:
            return Path(m.group(1).strip())
    return None


def pack_dir(technology: str) -> Path:
    """Locate a technology pack: via the A2 declaration, else the sibling akuri-oma-<tech>."""
    ref = REPO / "02-technologies" / technology / "pack.yaml"
    declared = _pack_path_from_ref(ref)
    if declared and declared.exists():
        return declared
    sibling = REPO.parent / f"akuri-oma-{technology}"
    return sibling if sibling.exists() else declared or sibling


def search_dirs():
    """Every root a rule/ruleset may live in: A2 itself + every technology pack."""
    out = [REPO]
    for d in sorted(REPO.parent.glob("akuri-oma-*")):
        if d != REPO and (d / "pack.yaml").exists():
            out.append(d)
    return out
