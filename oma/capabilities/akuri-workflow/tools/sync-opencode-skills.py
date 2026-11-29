#!/usr/bin/env python3
"""Project this capability's skills into the OpenCode skills channel.

OpenCode discovers skills only from fixed directories (`~/.config/opencode/
skills/<name>/SKILL.md`, project `.opencode/skills`, ...). This capability is
the source of truth; this tool copies its skills into the channel and can
detect drift.

Usage:
  python3 tools/sync-opencode-skills.py           # copy into the channel
  python3 tools/sync-opencode-skills.py --check   # exit 1 on drift
  python3 tools/sync-opencode-skills.py --remove  # remove only our skills
  ... --dest <dir>                                # override the channel root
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
MANIFEST_NAME = ".akuri-workflow-skills.json"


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


def drift(dest: Path, ids: list[str]) -> list[str]:
    problems: list[str] = []
    for skill_id in ids:
        src = SOURCE / skill_id
        dst = dest / skill_id
        if not dst.is_dir():
            problems.append(f"{skill_id}: missing in channel")
            continue
        for file in src.rglob("*"):
            if not file.is_file():
                continue
            rel = file.relative_to(src)
            mirror = dst / rel
            if not mirror.is_file():
                problems.append(f"{skill_id}: missing {rel}")
            elif mirror.read_bytes() != file.read_bytes():
                problems.append(f"{skill_id}: differs {rel}")
    return problems


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true")
    parser.add_argument("--remove", action="store_true")
    parser.add_argument("--dest")
    args = parser.parse_args()

    dest = channel_root(args.dest)
    ids = source_ids()

    if args.remove:
        remove(dest, sorted(set(ids) | set(read_manifest(dest))))
        return 0

    if args.check:
        problems = drift(dest, ids)
        if problems:
            for problem in problems:
                print(f"DRIFT: {problem}")
            print("FAIL: [sync-opencode-skills] channel is not in sync")
            return 1
        print(f"PASS: [sync-opencode-skills] {len(ids)} skill(s) in sync at {dest}")
        return 0

    dest.mkdir(parents=True, exist_ok=True)
    stale = [skill_id for skill_id in read_manifest(dest) if skill_id not in ids]
    remove(dest, stale)
    for skill_id in ids:
        target = dest / skill_id
        if target.is_dir():
            shutil.rmtree(target)
        shutil.copytree(SOURCE / skill_id, target)
        print(f"synced {target}")
    (dest / MANIFEST_NAME).write_text(json.dumps({"skills": ids}, indent=2) + "\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
