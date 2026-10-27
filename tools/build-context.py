#!/usr/bin/env python3
"""Build a construction context (A2): resolve the CONSTRUCTOR and INVOKE it.

Given an instance + artifact kind + a brief, it resolves the constructor (the
how-to's build script) and invokes it with the construction inputs the how-to
declares in its `entry.required` block. The brief supplies those inputs under the
same names, with hyphens written as underscores (`module-dir` -> `module_dir`).
The tool is artifact-agnostic: page, layout, module, and any future kind.

Usage:
    python3 tools/build-context.py --instance invesnetwork/frontend/invesnetwork-platform \\
        --target-kind page --brief brief.yaml [--action create|audit|fix] [--dry-run]

Exit: the constructor's exit (0 PASS / 1 FAIL); 2 intake incomplete; 3 unresolved.
"""

import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _packs import REPO, PackResolutionError, find_constructor, howto_entry, pack_chain  # noqa: E402
from _akuri import instance_file  # noqa: E402

# Inputs that name a folder; a relative value resolves against the A3 repo root.
DIR_KEYS = {"root", "backend-root", "page-dir", "module-dir", "layout-dir", "layouts-dir", "gate-root"}

PARAM_HELP = {
    "root": "parent folder of the artifact (absolute or relative to the A3 repo root)",
    "page": "artifact name (kebab-case)",
    "layout": "layout name (kebab-case)",
    "route": "route of the artifact",
    "module-dir": "module folder (absolute or relative to the A3 repo root)",
    "entity": "entity name (kebab-case)",
    "backend-root": "backend root folder (absolute or relative to the A3 repo root)",
    "layout-dir": "layout folder (absolute or relative to the A3 repo root)",
    "layouts-dir": "layouts root folder (absolute or relative to the A3 repo root)",
}


def frontmatter(text):
    if not text.startswith("---\n"):
        return {}
    end = text.find("\n---", 4)
    return {} if end == -1 else {m.group(1): m.group(2).strip()
                                 for m in (re.match(r"^([A-Za-z0-9_-]+):\s*(.*)$", ln)
                                           for ln in text[4:end].splitlines()) if m}


def load_brief(path):
    """Flat key/value brief. Hyphens and underscores name the same key."""
    out = {}
    for line in Path(path).read_text(encoding="utf-8").splitlines():
        m = re.match(r"^\s*([A-Za-z0-9_-]+):\s*(.*)$", line)
        if not m:
            continue
        key = m.group(1).lower().replace("-", "_")
        if key in ("page_brief", "brief"):
            continue
        out[key] = m.group(2).strip().strip('"').strip("'")
    return out


def instance_row(instance_id):
    parts = instance_id.split("/")
    if len(parts) != 3:
        return None
    project, layer, stem = parts
    path = instance_file(project, layer, stem)
    if path is None:
        return None
    f = frontmatter(path.read_text(encoding="utf-8"))
    return {"project": project, "technology": f.get("technology"), "target": f.get("path")}


def ts_runner(module: Path) -> list[str]:
    """The ts-node runner of a constructor.

    Prefer the pack's own installation; otherwise invoke it through npx with the
    TS toolchain pinned by the constructor's package.json (ts-node alone does not
    pull a compatible TypeScript)."""
    local = module / "node_modules" / ".bin" / "ts-node"
    if local.is_file():
        return [str(local)]
    packages = ["ts-node", "typescript"]
    manifest = module / "package.json"
    if manifest.is_file():
        try:
            deps = json.loads(manifest.read_text(encoding="utf-8")).get("devDependencies") or {}
            pinned = [f"{name}@{deps[name]}" for name in ("ts-node", "typescript") if name in deps]
            if pinned:
                packages = pinned
        except (json.JSONDecodeError, OSError):
            pass
    argv = ["npx", "--yes"]
    for package in packages:
        argv += ["--package", package]
    return argv + ["ts-node"]


def main() -> int:
    ap = argparse.ArgumentParser(description="Resolve the constructor and build the artifact.")
    ap.add_argument("--instance", required=True)
    ap.add_argument("--target-kind", default="page")
    ap.add_argument("--brief", required=True)
    ap.add_argument("--action", default="create", choices=["create", "audit", "fix"])
    ap.add_argument("--technology")
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    brief = load_brief(args.brief)

    row = instance_row(args.instance)
    if not row:
        print(f"FAIL: instance not found: {args.instance}")
        return 3
    tech = args.technology or row["technology"]

    try:
        packs = pack_chain(tech, project=row["project"], require_declared=True)
    except PackResolutionError as exc:
        print(f"FAIL: {exc}")
        return 3
    ctor = find_constructor(packs, args.target_kind)
    if not ctor:
        print(f"FAIL: no create-{args.target_kind} constructor found for {tech}")
        return 3
    build = Path(ctor["build"]) if ctor["build"] else None
    if not build or not build.is_file():
        print(f"FAIL: create-{args.target_kind} constructor has no build script: "
              f"{ctor['howto'] or ctor['module']}")
        return 3

    required = [str(x) for x in (howto_entry(ctor["howto"]).get("required") or [])]
    if not required:
        print(f"FAIL: the create-{args.target_kind} how-to declares no entry.required: "
              f"{ctor['howto'] or ctor['module']}")
        return 3

    missing, values = [], {}
    for key in required:
        value = brief.get(key.lower().replace("-", "_"), "")
        if value:
            values[key] = value
        else:
            missing.append(key)
    if missing:
        print("SOCRATIC: intake incomplete — the constructor requires:")
        for key in missing:
            print(f"  - {key}: {PARAM_HELP.get(key, key)}")
        return 2

    argv = [str(build)]
    for key in required:
        value = values[key]
        if key in DIR_KEYS and not Path(value).is_absolute():
            value = str(REPO.parent / value)
        argv += [f"--{key}", value]
    argv += ["--action", args.action]

    cmd = ts_runner(Path(ctor["module"])) + argv
    if args.dry_run:
        print("DRY-RUN:", " ".join(cmd))
        return 0
    proc = subprocess.run(cmd, cwd=str(build.parent), capture_output=True, text=True, timeout=120)
    out = (proc.stdout + proc.stderr).strip()
    print(out)
    print(f"[build-context] constructor={build} action={args.action} exit={proc.returncode}")
    return proc.returncode


if __name__ == "__main__":
    sys.exit(main())
