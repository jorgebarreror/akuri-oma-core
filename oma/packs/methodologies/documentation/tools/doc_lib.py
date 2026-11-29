#!/usr/bin/env python3
"""Shared helpers for the akuri-oma-documentation gates.

Frontmatter/section parsing, epic resolution and LOCAL RULES discovery/composition.
Deterministic: same inputs, same outputs.
"""

from __future__ import annotations

import json
import re
import shutil
import subprocess
from pathlib import Path

OMA = Path(__file__).resolve().parents[4]

BASE_FIELDS = ["file", "doc-type", "level", "area", "position", "title", "summary"]
TRANSVERSAL_EXTRA = ["epic", "transversal", "project", "layers", "flows", "routes", "models"]
EPIC_EXTRA = ["epic", "project", "corpus-root", "transversals"]
SECTIONS_EN = [
    "01-DESCRIPTION",
    "02-RULES",
    "03-PERSISTENCE",
    "04-BACKEND",
    "05-FRONTEND-LOGIC",
    "06-FRONTEND-VISUAL",
    "07-VISUAL-EXPERIENCES",
    "08-TRACEABILITY",
]
SECTIONS_ES = [
    "01-DESCRIPCION",
    "02-REGLAS",
    "03-PERSISTENCIA",
    "04-BACKEND",
    "05-FRONTEND-LOGICA",
    "06-FRONTEND-VISUAL",
    "07-EXPERIENCIAS-VISUALES",
    "08-TRAZABILIDAD",
]
# Bilingual: a transversal may use the English set OR the Spanish set, in order.
SECTIONS = SECTIONS_EN
DESC_KEYS = ["user-story", "use-case", "ux-ui"]


def section_at(present: list[str], positions: dict, ordinal: int) -> str:
    """Return the content of the section at the given ORDINAL position (0-based),
    language-agnostic (English or Spanish heading names)."""
    if ordinal >= len(present):
        return ""
    sid = present[ordinal]
    return positions.get(sid, "")


def parse_frontmatter(text: str) -> dict:
    if not text.startswith("---\n"):
        return {}
    end = text.find("\n---", 4)
    if end == -1:
        return {}
    body = text[4:end]
    out = {}
    for line in body.splitlines():
        if not line.strip() or line.strip().startswith("#"):
            continue
        m = re.match(r"^([A-Za-z0-9_-]+):\s*(.*)$", line)
        if m:
            out[m.group(1)] = m.group(2).strip()
    return out


def _list(raw) -> list[str]:
    if raw is None:
        return []
    raw = str(raw).strip()
    if raw.startswith("[") and raw.endswith("]"):
        raw = raw[1:-1]
    return [x.strip().strip("'\"") for x in re.split(r"[,\s]+", raw) if x.strip()]


def frontmatter_list(doc: dict, key: str) -> list[str]:
    return _list(doc.get(key, ""))


def read_file(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def section_positions(text: str) -> dict:
    """Map section id -> (start, end) using `## SECTION NN-NAME` headings."""
    out = {}
    lines = text.splitlines()
    idxs = []
    for i, line in enumerate(lines):
        m = re.match(r"^#{1,3}\s+SECTION\s+(\d{2}-[A-Z0-9-]+)\s*$", line.strip())
        if m:
            idxs.append((m.group(1), i))
    for n, (sid, start) in enumerate(idxs):
        end = idxs[n + 1][1] if n + 1 < len(idxs) else len(lines)
        out[sid] = "\n".join(lines[start:end])
    return out


def ordered_sections(text: str) -> list[str]:
    ids = []
    for line in text.splitlines():
        m = re.match(r"^#{1,3}\s+SECTION\s+(\d{2}-[A-Z0-9-]+)\s*$", line.strip())
        if m:
            ids.append(m.group(1))
    return ids


def find_local_rules(corpus_root: Path) -> Path | None:
    """The local rules dir: <corpus>/rules or <corpus>/../rules (colocated .akuri/rules)."""
    for cand in (corpus_root / "rules", corpus_root.parent / "rules"):
        if (cand / "rules.yaml").exists():
            return cand
    return None


def load_rules_yaml(rules_dir: Path) -> dict:
    import yaml  # type: ignore

    try:
        with (rules_dir / "rules.yaml").open(encoding="utf-8") as fh:
            data = yaml.safe_load(fh) or {}
    except Exception:
        return {}
    return data if isinstance(data, dict) else {}


def local_check_scripts(rules_dir: Path) -> list[Path]:
    return sorted(rules_dir.glob("check-*.py"))


def run_local_checks(rules_dir: Path, target: Path) -> list[str]:
    """Run each local check-*.py against the target. Returns list of FAIL messages."""
    fails = []
    for script in local_check_scripts(rules_dir):
        proc = subprocess.run(
            ["python3", str(script), "--path", str(target)],
            capture_output=True, text=True,
        )
        if proc.returncode != 0:
            fails.append(f"local check {script.name}: {proc.stdout.strip() or proc.stderr.strip()}")
    return fails


def run_adl_check(sketch: Path) -> tuple[bool, str]:
    """Validate an ADL sketch via akuri-adl (adl check). Missing engine = WARN, not FAIL."""
    engine = shutil.which("adl.mjs")
    if not engine:
        for cand in (
            OMA / "languages" / "adl" / "bin" / "adl.mjs",
        ):
            if cand.exists():
                engine = str(cand)
                break
    if not engine:
        return True, "WARN: akuri-adl engine not found; sketch not validated"
    proc = subprocess.run(["node", engine, "check", str(sketch)], capture_output=True, text=True)
    return proc.returncode == 0, (proc.stdout or proc.stderr).strip()[-800:]


def run_pseudo_check(mechanism: Path) -> tuple[bool, str]:
    engine = shutil.which("oma.mjs")
    if not engine:
        for cand in (OMA / "languages" / "pseudocode" / "bin" / "oma.mjs",):
            if cand.exists():
                engine = str(cand)
                break
    if not engine:
        return True, "WARN: akuri-pseudocode engine not found; mechanism not validated"
    proc = subprocess.run(
        ["node", engine, "check-syntax", "--path", str(mechanism)],
        capture_output=True, text=True,
    )
    return proc.returncode == 0, (proc.stdout or proc.stderr).strip()[-800:]


def resolve_epic_folder(corpus_root: Path, epic: str) -> Path:
    if (corpus_root / "epics").is_dir():
        return corpus_root / "epics" / epic
    return corpus_root / epic


def resolve_transversal_path(epic_folder: Path, transversal: str) -> Path:
    cands = [
        epic_folder / f"transversal-{transversal}.md",
        epic_folder / f"{transversal}.md",
    ]
    for c in cands:
        if c.exists():
            return c
    return cands[0]