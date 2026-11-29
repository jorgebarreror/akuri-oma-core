#!/usr/bin/env python3
"""Generate `packs.yaml` — the single machine catalogue of the pack library.

The source of truth is each pack's `pack.yaml`; this tool derives the catalogue and
never invents data. `check-packs.py` (K05) fails when the catalogue drifts from the
packs, so the file is generated, not edited by hand.

Usage:
  python3 tools/build-packs-index.py            # write packs.yaml
  python3 tools/build-packs-index.py --check    # exit 1 if packs.yaml is stale
Exit: 0 written/up to date; 1 stale (--check) or invalid pack.
"""
from __future__ import annotations

import argparse
import sys
from pathlib import Path

try:
    import yaml
except ImportError:
    print("FAIL build-packs-index: PyYAML is required (pip install pyyaml)", file=sys.stderr)
    sys.exit(1)

ROOT = Path(__file__).resolve().parent.parent
SKIP_DIRS = {"node_modules", ".git", "examples", "dist", "build", "__pycache__", ".venv"}
CATALOGUE = ROOT / "packs.yaml"


def skipped(path: Path) -> bool:
    return any(part in SKIP_DIRS for part in path.relative_to(ROOT).parts)


def discover() -> list[Path]:
    found = []
    for manifest in sorted(ROOT.rglob("pack.yaml")):
        if skipped(manifest):
            continue
        found.append(manifest)
    return found


def load_manifest(path: Path) -> dict:
    try:
        data = yaml.safe_load(path.read_text(encoding="utf-8"))
    except yaml.YAMLError as exc:
        raise SystemExit(f"FAIL build-packs-index: {path.relative_to(ROOT)} is not YAML: {exc}")
    if not isinstance(data, dict):
        raise SystemExit(f"FAIL build-packs-index: {path.relative_to(ROOT)} has no mapping")
    return data


def build() -> dict:
    packs = {}
    seen = {}
    for manifest_path in discover():
        manifest = load_manifest(manifest_path)
        pack_id = str(manifest.get("pack", "")).strip()
        version = str(manifest.get("version", "")).strip()
        kind = str(manifest.get("kind", "")).strip()
        technology = str(manifest.get("technology", pack_id)).strip()
        if not pack_id or not version or not kind:
            raise SystemExit(
                f"FAIL build-packs-index: {manifest_path.relative_to(ROOT)} lacks pack/version/kind"
            )
        if pack_id in seen:
            raise SystemExit(
                f"FAIL build-packs-index: duplicate pack id '{pack_id}' in "
                f"{seen[pack_id]} and {manifest_path.relative_to(ROOT)}"
            )
        seen[pack_id] = str(manifest_path.relative_to(ROOT))
        entry = {
            "path": str(manifest_path.parent.relative_to(ROOT)),
            "kind": kind,
            "technology": technology,
            "family": str(manifest.get("family", technology)).strip(),
            "version": version,
        }
        for key in ("variant",):
            if str(manifest.get(key, "")).strip():
                entry[key] = str(manifest[key]).strip()
        if manifest.get("selectable") is False:
            entry["selectable"] = False
        for key in ("includes", "drift"):
            value = manifest.get(key) or []
            if isinstance(value, str):
                value = [value]
            value = [str(v).strip() for v in value if str(v).strip()]
            if value:
                entry[key] = value
        aliases = manifest.get("aliases") or []
        if isinstance(aliases, str):
            aliases = [aliases]
        aliases = [str(a).strip() for a in aliases if str(a).strip()]
        if aliases:
            entry["aliases"] = aliases
        packs[pack_id] = entry
    return {
        "schemaVersion": 1,
        "barrel": "packs",
        "generated-by": "tools/build-packs-index.py",
        "packs": dict(sorted(packs.items())),
    }


def render(data: dict) -> str:
    return yaml.safe_dump(data, sort_keys=False, allow_unicode=True, width=100)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()

    data = build()
    text = render(data)
    if args.check:
        current = CATALOGUE.read_text(encoding="utf-8") if CATALOGUE.is_file() else ""
        if current != text:
            print("FAIL build-packs-index: packs.yaml is stale; run tools/build-packs-index.py")
            return 1
        print(f"PASS build-packs-index — {len(data['packs'])} pack(s), catalogue up to date")
        return 0

    CATALOGUE.write_text(text, encoding="utf-8")
    print(f"PASS build-packs-index — {len(data['packs'])} pack(s) written to packs.yaml")
    return 0


if __name__ == "__main__":
    sys.exit(main())
