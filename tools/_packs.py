"""Shared pack resolution for the A2 tools.

A technology PACK is a self-contained knowledge artifact holding a domain's
rules/rulesets/constructors/patterns/design-system + gates, self-described by its
`pack.yaml`. Packs live under `oma/packs/` and may be FLAT (`oma/packs/mariadb/`)
or GROUPED by domain (`oma/packs/persistence/mariadb/`). The bundled registry
(`oma/packs/packs.yaml`) declares every pack path; the engine also discovers
`pack.yaml` recursively for external roots. A2 declares WHICH pack + version a
technology uses (`02-technologies/<tech>/pack.yaml` with a `path`). External pack
roots can be added via `AKURI_PACKS_PATH` (colon-separated). These helpers locate the
packs and enumerate every root the tools must search.
"""

import os
import re
from pathlib import Path

try:  # PyYAML is available in the MCP runtime; keep a minimal fallback for portability.
    import yaml  # type: ignore
except ImportError:  # pragma: no cover
    yaml = None

# The A2 registry root: these tools read A2's 03-projects/02-technologies. Env-overridable.
REPO = Path(os.environ.get("AKURI_OMA_A2_ROOT", "/mnt/PROJECTS/00-AKURI-OMA/oma/specifications"))

# Imported lazily to avoid a cycle: _akuri depends only on Path.
from _akuri import all_akuri_roots  # noqa: E402

PACKS_REPO = Path(os.environ.get("AKURI_PACKS_ROOT", REPO.parent / "packs"))

# Directories that must never be treated as pack sources.
SKIP_PARTS = {"node_modules", ".git", "examples", "dist", "build", ".venv", "__pycache__"}


def _read_manifest(path: Path) -> dict:
    """Read the TOP-LEVEL keys of a frontmatter-style manifest.

    Pack manifests are not strict YAML: descriptions may contain an unquoted `:`.
    A full YAML parser rejects those files, so we parse only the keys the engine
    needs (path, technology, pack, version, kind) with a line regex.
    """
    if not path.exists():
        return {}
    data: dict[str, str] = {}
    for line in path.read_text(encoding="utf-8").splitlines():
        if line.strip() == "---":
            continue
        m = re.match(r"^([A-Za-z0-9_-]+):\s*(.*)$", line)
        if not m:
            continue
        key, value = m.group(1), m.group(2).strip()
        if value and not value.startswith("#"):
            data[key] = value.strip('"').strip("'")
    return data


def _read_registry(path: Path) -> dict:
    """Read `packs.yaml` (nested mapping) with PyYAML, with a minimal fallback."""
    if not path.exists():
        return {}
    if yaml is not None:
        try:
            for doc in yaml.safe_load_all(path.read_text(encoding="utf-8")):
                if isinstance(doc, dict) and isinstance(doc.get("packs"), dict):
                    return doc
        except Exception:
            pass
    packs: dict[str, dict] = {}
    current = None
    for line in path.read_text(encoding="utf-8").splitlines():
        m = re.match(r"^\s{2}([A-Za-z0-9_-]+):\s*$", line)
        if m:
            current = m.group(1)
            packs[current] = {}
            continue
        m = re.match(r"^\s{4}(path|technology|version|kind):\s*(.+)$", line)
        if current and m:
            packs[current][m.group(1)] = m.group(2).strip().strip('"').strip("'")
    return {"packs": packs}


def _pack_path_from_ref(ref: Path):
    """Read the `path` declared by an A2 technology pointer (absolute or relative)."""
    data = _read_manifest(ref)
    raw = data.get("path")
    if not raw:
        return None
    p = Path(str(raw))
    if not p.is_absolute():
        p = (ref.parent / p).resolve()
    return p if p.exists() else None


def _pack_roots() -> list[Path]:
    """Every pack source: the bundled `oma/packs/` + AKURI_PACKS_PATH external roots."""
    roots = [PACKS_REPO]
    env = os.environ.get("AKURI_PACKS_PATH", "")
    for p in env.split(":") if env else []:
        root = Path(p)
        if root.is_dir() and root not in roots:
            roots.append(root)
    return roots


def _registry_entries(root: Path) -> list[dict]:
    """Entries of `<root>/packs.yaml`, resolved to existing pack folders."""
    data = _read_registry(root / "packs.yaml")
    packs = data.get("packs") if isinstance(data, dict) else None
    if not isinstance(packs, dict):
        return []
    out = []
    for key, value in packs.items():
        if not isinstance(value, dict):
            continue
        raw = value.get("path")
        if not raw:
            continue
        path = root / str(raw)
        if path.is_dir() and (path / "pack.yaml").is_file():
            out.append({
                "key": key,
                "path": path,
                "technology": value.get("technology") or key,
                "version": value.get("version"),
            })
    return out


def _iter_pack_dirs(root: Path):
    """Yield every pack folder under a root: registry first, then flat/recursive discovery."""
    seen: set[Path] = set()
    for entry in _registry_entries(root):
        path = entry["path"].resolve()
        if path not in seen:
            seen.add(path)
            yield path
    for pattern in ("*/pack.yaml", "**/pack.yaml"):
        for manifest in sorted(root.glob(pattern)):
            if any(part in SKIP_PARTS for part in manifest.parts):
                continue
            path = manifest.parent.resolve()
            if path not in seen:
                seen.add(path)
                yield path


def _manifest_technology(manifest: Path) -> str:
    data = _read_manifest(manifest)
    return str(data.get("technology") or data.get("pack") or "")


def pack_dir(technology: str) -> Path:
    """Locate a pack: A2 declaration, then registry, then recursive, then flat fallback."""
    ref = REPO / "02-technologies" / technology / "pack.yaml"
    declared = _pack_path_from_ref(ref)
    if declared and declared.exists():
        return declared

    for root in _pack_roots():
        for entry in _registry_entries(root):
            if technology in (entry["key"], entry["technology"]):
                return entry["path"]
        for manifest in sorted(root.glob("**/pack.yaml")):
            if any(part in SKIP_PARTS for part in manifest.parts):
                continue
            if _manifest_technology(manifest) == technology:
                return manifest.parent
        flat = root / technology
        if flat.is_dir():
            return flat

    return PACKS_REPO / technology


def search_dirs():
    """Every root a rule/ruleset may live in: A2 itself + every pack in every pack root +
    every project's local `.akuri` root (LOCAL_FIRST)."""
    out = [REPO]
    for root in _pack_roots():
        for pack in _iter_pack_dirs(root):
            if pack not in out:
                out.append(pack)
    for root in all_akuri_roots():
        if root not in out:
            out.append(root)
    return out
