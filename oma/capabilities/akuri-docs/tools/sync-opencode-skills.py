#!/usr/bin/env python3
"""Publish this capability's skills into the OpenCode skills channel.

Usage:
  python3 sync-opencode-skills.py           # copy into the channel
  python3 sync-opencode-skills.py --check   # exit 1 on drift
  python3 sync-opencode-skills.py --remove  # remove only our skills
  ... --dest <dir>                          # override the channel root
"""
from __future__ import annotations

import argparse
import json
import os
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "skills"
MANIFEST_NAME = ".akuri-docs-skills.json"


def channel_root(dest: str | None) -> Path:
    if dest:
        return Path(dest).expanduser().resolve()
    config = os.environ.get("OPENCODE_CONFIG_DIR")
    base = Path(config).expanduser() if config else Path.home() / ".config" / "opencode"
    return base.resolve() / "skills"


def source_ids() -> list[str]:
    return sorted(p.name for p in SOURCE.iterdir() if p.is_dir() and (p / "SKILL.md").is_file())


def read_manifest(dest: Path) -> list[str]:
    file = dest / MANIFEST_NAME
    if not file.is_file():
        return []
    try:
        return list(json.loads(file.read_text()).get("skills", []))
    except json.JSONDecodeError:
        return []


def remove(dest: Path, ids: list[str]) -> None:
    for skill_id in ids:
        target = dest / skill_id
        if target.is_dir():
            shutil.rmtree(target)
            print(f"removed {target}")
    manifest = dest / MANIFEST_NAME
    if manifest.is_file():
        manifest.unlink()
        print(f"removed {manifest}")


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true", help="exit 1 on drift")
    parser.add_argument("--remove", action="store_true", help="remove only our skills")
    parser.add_argument("--dest", default=None, help="override the channel root")
    args = parser.parse_args()

    dest = channel_root(args.dest)
    ids = source_ids()

    if args.remove:
        remove(dest, read_manifest(dest) or ids)
        return 0

    if args.check:
        drift = []
        for skill_id in ids:
            target = dest / skill_id / "SKILL.md"
            source = SOURCE / skill_id / "SKILL.md"
            if not target.is_file() or target.read_bytes() != source.read_bytes():
                drift.append(skill_id)
        if drift:
            print("drift: " + ", ".join(drift))
            return 1
        print("skills sincronizados")
        return 0

    dest.mkdir(parents=True, exist_ok=True)
    for skill_id in ids:
        target = dest / skill_id
        if target.exists():
            shutil.rmtree(target)
        shutil.copytree(SOURCE / skill_id, target)
        print(f"synced {target}")
    (dest / MANIFEST_NAME).write_text(
        json.dumps({"skills": ids}, indent=2) + "\n", encoding="utf-8"
    )
    print(f"manifest {dest / MANIFEST_NAME}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
