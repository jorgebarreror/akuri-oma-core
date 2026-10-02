"""Shared LOCAL-FIRST resolution for the A2 tools.

A project may keep its documentation AND the data of the Akuri-OMA tools colocated in
its own repo under `.akuri/` (instance-pool, rules, rulesets, docs, tools). A2 then
keeps only a POINTER: `03-projects/<p>/00-manifest/00-project-manifest.md` with
`repo-location` and `akuri-root`.

These helpers resolve a project's local corpus and let every tool prefer it over A2
(LOCAL_FIRST): if `<repo>/<akuri-root>/<section>` exists, use it; else fall back to
A2 `03-projects/<p>/<section>`.
"""

import os
import re
from pathlib import Path

# The A2 registry root: these tools read A2's 03-projects/02-technologies. Env-overridable.
REPO = Path(os.environ.get("AKURI_OMA_A2_ROOT", "/mnt/PROJECTS/00-AKURI-OMA/akuri-oma-specifications"))


def frontmatter_field(text: str, key: str) -> str:
    if not text.startswith("---\n"):
        return ""
    end = text.find("\n---", 4)
    if end == -1:
        return ""
    for line in text[4:end].splitlines():
        m = re.match(rf"^{re.escape(key)}:\s*(.+)$", line)
        if m:
            return m.group(1).strip()
    return ""


def project_pointer(project: str) -> Path:
    """The A2 pointer manifest of a project (the registry that declares where it lives)."""
    return REPO / "03-projects" / project / "00-manifest" / "00-project-manifest.md"


def project_akuri_root(project: str) -> Path | None:
    """Resolve `<repo>/<akuri-root>` for a project from its A2 pointer. None if undeclared."""
    ptr = project_pointer(project)
    if not ptr.exists():
        return None
    text = ptr.read_text(encoding="utf-8")
    repo = frontmatter_field(text, "repo-location")
    akuri = frontmatter_field(text, "akuri-root") or ".akuri"
    if not repo:
        return None
    root = Path(repo) / akuri
    return root if root.is_dir() else None


def candidates(project: str, section: str) -> list[Path]:
    """Ordered candidates for a section: local `.akuri/<section>` first, then A2.

    Sections: 00-manifest, 01-tech-stack, 02-instance-pool, 03-real-value, 04-testing,
    rules, rulesets, tools, docs.
    """
    out = []
    local = project_akuri_root(project)
    if local:
        out.append(local / section)
    out.append(REPO / "03-projects" / project / section)
    return out


def instance_file(project: str, layer: str, stem: str) -> Path | None:
    """Local-first lookup of an INSTANCE document."""
    for cand in candidates(project, "02-instance-pool"):
        p = cand / layer / f"{stem}.md"
        if p.exists():
            return p
    return None


def all_akuri_roots() -> list[Path]:
    """Every project's local `.akuri` root (for search_dirs)."""
    out = []
    for ptr in sorted((REPO / "03-projects").glob("*/00-manifest/00-project-manifest.md")):
        project = ptr.parent.parent.name
        root = project_akuri_root(project)
        if root:
            out.append(root)
    return out