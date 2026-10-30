"""Resolve A2 project pointers on this machine.

The registry (`03-projects/projects.yaml`) is shared: it declares, per project,
a `repo-location` relative to a configurable projects root. The machine-local
layer (`<workspace>/local/local.yaml`, never versioned) supplies that root and
optional per-project overrides.

Resolution order:
  1. absolute `repo-location`                       (legacy, used as-is)
  2. per-project override in local.yaml             (absolute or relative)
  3. `AKURI_PROJECTS_ROOT`                          (environment)
  4. `projects_root` in local.yaml
  5. `/mnt/PROJECTS`                                (default)

Stdlib only: this module is imported by the A2 gate, the MCP tools and
`bin/akuri-local`, and must run without PyYAML.
"""

from __future__ import annotations

import os
from pathlib import Path

A2_ROOT = Path(__file__).resolve().parent.parent
WORKSPACE = A2_ROOT.parent.parent
DEFAULT_ROOT = Path("/mnt/PROJECTS")


def _scalar(value: str):
    value = value.strip()
    if value in ("{}", "{ }"):
        return {}
    if value in ("[]", "[ ]"):
        return []
    if len(value) >= 2 and value[0] == value[-1] and value[0] in "\"'":
        return value[1:-1]
    return value


def parse_yaml(text: str) -> dict:
    """Minimal parser for the registry/local files (maps of scalars, no lists)."""
    root: dict = {}
    stack = [(-1, root)]
    for raw in text.splitlines():
        line = raw.split(" #", 1)[0].rstrip()
        stripped = line.strip()
        if not stripped or stripped.startswith("#") or stripped == "---":
            continue
        indent = len(line) - len(line.lstrip())
        key, sep, value = stripped.partition(":")
        if not sep:
            continue
        key = key.strip()
        value = value.strip()
        while stack and indent <= stack[-1][0]:
            stack.pop()
        parent = stack[-1][1]
        if value == "":
            child: dict = {}
            parent[key] = child
            stack.append((indent, child))
        else:
            parent[key] = _scalar(value)
    return root


def local_file() -> Path:
    env = os.environ.get("AKURI_LOCAL_FILE")
    if env:
        return Path(env).expanduser()
    workspace = os.environ.get("AKURI_WORKSPACE")
    base = Path(workspace).expanduser() if workspace else WORKSPACE
    return base / "local" / "local.yaml"


def load_local() -> dict:
    path = local_file()
    if not path.is_file():
        return {}
    try:
        return parse_yaml(path.read_text(encoding="utf-8"))
    except OSError:
        return {}


def projects_root() -> Path:
    env = os.environ.get("AKURI_PROJECTS_ROOT")
    if env:
        return Path(env).expanduser()
    value = load_local().get("projects_root")
    if value:
        return Path(str(value)).expanduser()
    return DEFAULT_ROOT


def load_registry() -> dict:
    path = A2_ROOT / "03-projects" / "projects.yaml"
    if not path.is_file():
        return {}
    try:
        data = parse_yaml(path.read_text(encoding="utf-8"))
    except OSError:
        return {}
    projects = data.get("projects")
    return projects if isinstance(projects, dict) else {}


def resolve_repo(name: str, entry: dict | None = None) -> Path | None:
    """Absolute path of a registered project on this machine, or None."""
    if entry is None:
        entry = load_registry().get(name)
    if not isinstance(entry, dict):
        return None
    location = str(entry.get("repo-location", "")).strip()
    if not location:
        return None
    if os.path.isabs(location):
        return Path(location)
    local_projects = load_local().get("projects")
    override = local_projects.get(name) if isinstance(local_projects, dict) else None
    if override:
        candidate = Path(str(override)).expanduser()
        return candidate if candidate.is_absolute() else projects_root() / candidate
    return projects_root() / location
