#!/usr/bin/env python3
"""build-instance.py — scaffold an Akuri-OMA Angular instance from the boilerplate kit.

Overlays `files/` onto a target workspace (or a fresh dir), merges the workspace config
(tsconfig paths · angular.json schematics + budgets), removes the CLI's `app.html`/`app.css`
(components are INLINE), and generates the themes. Idempotent — safe to re-run.

Typical flow (CLI first, then complete):
  ng new acme --style=css --standalone --routing
  python3 build-instance.py --name acme --dir ./acme
  (cd acme && npm i -D tailwindcss @tailwindcss/postcss postcss && npm i @jsverse/transloco lucide-angular @angular/cdk --legacy-peer-deps && ng build)

Usage: python3 build-instance.py --name <name> [--dir <path>] [--no-themes]
"""

import argparse
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent            # …/instance-boilerplate
KIT = HERE / "files"
KIT_META = ("tsconfig.paths.json", "angular.schematics.json", "angular.budgets.json")


def _strip_jsonc(text: str) -> str:
    """Remove // and /* */ comments (outside strings) + trailing commas — angular.json/tsconfig.json are JSONC."""
    out: list[str] = []
    i, n, in_str = 0, len(text), False
    while i < n:
        c = text[i]
        if in_str:
            out.append(c)
            if c == "\\" and i + 1 < n:
                out.append(text[i + 1])
                i += 2
                continue
            if c == '"':
                in_str = False
            i += 1
            continue
        if c == '"':
            in_str = True
            out.append(c)
            i += 1
            continue
        if c == "/" and i + 1 < n and text[i + 1] == "/":
            while i < n and text[i] != "\n":
                i += 1
            continue
        if c == "/" and i + 1 < n and text[i + 1] == "*":
            i += 2
            while i + 1 < n and not (text[i] == "*" and text[i + 1] == "/"):
                i += 1
            i += 2
            continue
        out.append(c)
        i += 1
    return re.sub(r",(\s*[}\]])", r"\1", "".join(out))


def load(path: Path):
    p = Path(path)
    if not p.is_file():
        return None
    text = p.read_text(encoding="utf-8")
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        return json.loads(_strip_jsonc(text))


def merge_into(target: dict, patch: dict | None) -> None:
    """Deep-merge `patch` into `target` (skip `//` comment keys)."""
    for key, value in (patch or {}).items():
        if key.startswith("//"):
            continue
        if isinstance(value, dict) and isinstance(target.get(key), dict):
            merge_into(target[key], value)
        else:
            target[key] = value


def main() -> int:
    ap = argparse.ArgumentParser(description="Create an Akuri-OMA Angular instance from the kit.")
    ap.add_argument("--name", required=True, help="instance/workspace name")
    ap.add_argument("--dir", default=None, help="target workspace (default: ./<name>)")
    ap.add_argument("--no-themes", dest="themes", action="store_false", default=True,
                    help="skip generating the theme configs")
    args = ap.parse_args()

    if not KIT.is_dir():
        print(f"FAIL: kit not found: {KIT}")
        return 2
    target = Path(args.dir or f"./{args.name}").resolve()
    target.mkdir(parents=True, exist_ok=True)
    print(f"→ target : {target}")

    # 1) overlay the kit (skip the kit's own meta files)
    shutil.copytree(KIT, target, dirs_exist_ok=True, ignore=shutil.ignore_patterns(*KIT_META))
    print(f"→ overlay: {KIT}")

    # 2) tsconfig paths (aliases @core/@shared/@modules/@environments)
    tsconfig = target / "tsconfig.json"
    base = load(tsconfig)
    if base is not None:
        patch = (load(KIT / "tsconfig.paths.json") or {}).get("compilerOptions", {})
        merge_into(base.setdefault("compilerOptions", {}), patch)
        tsconfig.write_text(json.dumps(base, indent=2) + "\n", encoding="utf-8")
        print("→ tsconfig.json: aliases merged")
    else:
        print("! tsconfig.json not found — run `ng new` first, then re-run (or merge files/tsconfig.paths.json)")

    # 3) angular.json schematics (standalone + inline) + budgets
    angular = target / "angular.json"
    data = load(angular)
    if data and data.get("projects"):
        name = args.name if args.name in data["projects"] else next(iter(data["projects"]))
        project = data["projects"][name]
        merge_into(project.setdefault("schematics", {}), load(KIT / "angular.schematics.json"))
        prod = (
            project.setdefault("architect", {})
            .setdefault("build", {})
            .setdefault("configurations", {})
            .setdefault("production", {})
        )
        merge_into(prod, load(KIT / "angular.budgets.json"))
        angular.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
        print(f"→ angular.json: schematics + budgets merged (project '{name}')")
    else:
        print("! angular.json not found — run `ng new` first, then re-run (or merge files/angular.*.json)")

    # 4) remove the CLI side templates (Akuri-OMA components are INLINE)
    for rel in ("src/app/app.html", "src/app/app.css", "src/app/app.scss"):
        p = target / rel
        if p.exists():
            p.unlink()
            print(f"→ removed {rel}")

    # 5) generate the themes (the design-system catalog)
    if args.themes:
        script = HERE / "build-themes.py"
        if script.is_file():
            r = subprocess.run(
                [sys.executable, str(script), "--out", str(target / "public/assets/themes")],
                capture_output=True, text=True,
            )
            last = (r.stdout or r.stderr).strip().splitlines()
            print("→ themes :", last[-1] if last else f"exit {r.returncode}")
        else:
            print("! build-themes.py not found — themes not generated")

    # 6) next steps
    checker = HERE.parent.parent / "rules/instance/instance-conformance/deterministic/check-instance-conformance.py"
    print("\nNext steps:")
    print("  npm i -D tailwindcss @tailwindcss/postcss postcss")
    print("  npm i @jsverse/transloco lucide-angular @angular/cdk --legacy-peer-deps")
    print(f"  (cd {target} && ng build)")
    print("\nVerify the instance conforms:")
    print(f"  python3 {checker} --path {target}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
