"""Shared LOCAL-FIRST resolution for the A2 tools.

A2 keeps only a registry: `03-projects/projects.yaml` with
`{name: {repo-location, akuri-root}}`. Everything else — manifest, tech-stack,
instance-pool, rules, rulesets, docs and tools — lives in the project at
`<repo>/<akuri-root>/`. There is no A2 content to fall back to.
"""

import os
import sys
from pathlib import Path

try:  # PyYAML is available in the MCP runtime.
    import yaml  # type: ignore
except ImportError:  # pragma: no cover
    yaml = None

# The A2 registry root. Env-overridable.
REPO = Path(os.environ.get(
    "AKURI_OMA_A2_ROOT",
    str(Path(__file__).resolve().parents[3] / "oma" / "specifications"),
))
REGISTRY = REPO / "03-projects" / "projects.yaml"

# A2 owns the machine-local resolution (projects_root + overrides).
sys.path.insert(0, str(REPO / "tools"))
try:  # pragma: no cover - depends on the workspace layout
    import _paths  # type: ignore
except ImportError:
    _paths = None


def projects() -> dict:
    """The project registry: name -> {repo-location, akuri-root}."""
    if yaml is None or not REGISTRY.is_file():
        return {}
    try:
        data = yaml.safe_load(REGISTRY.read_text(encoding="utf-8"))
    except yaml.YAMLError:
        return {}
    entries = data.get("projects") if isinstance(data, dict) else None
    return entries if isinstance(entries, dict) else {}


def project_akuri_root(project: str) -> Path | None:
    """Resolve `<repo>/<akuri-root>` for a project. None if undeclared or missing."""
    entry = projects().get(project)
    if not isinstance(entry, dict):
        return None
    if _paths is not None:
        repo = _paths.resolve_repo(project, entry)
    else:
        raw = str(entry.get("repo-location", "")).strip()
        repo = Path(raw) if raw else None
    if repo is None:
        return None
    akuri = str(entry.get("akuri-root") or ".akuri").strip()
    root = Path(repo) / akuri
    return root if root.is_dir() else None


def candidates(project: str, section: str) -> list[Path]:
    """The project's local `<akuri>/<section>`, if the root exists."""
    local = project_akuri_root(project)
    return [local / section] if local else []


def instance_file(project: str, layer: str, stem: str) -> Path | None:
    """Local lookup of an INSTANCE document."""
    for cand in candidates(project, "02-instance-pool"):
        p = cand / layer / f"{stem}.md"
        if p.exists():
            return p
    return None


def all_akuri_roots() -> list[Path]:
    """Every registered project's local `.akuri` root."""
    out = []
    for project in sorted(projects()):
        root = project_akuri_root(project)
        if root and root not in out:
            out.append(root)
    return out
