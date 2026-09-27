#!/usr/bin/env python3
"""Deterministic BUILDER for how-to-adjust-layout — ENGINEERING.

Adds/removes a canonical folder under src/core, src/modules or src/shared
(never under shared/design nor shared/api-sdk — they have their own how-tos),
with .gitkeep on empty leaves, and keeps the tsconfig aliases consistent.

Idempotent, non-destructive. Refuses out-of-scope paths.



Usage:
    build.py --root <monorepo-root> --instance <kebab-name> --add <relpath>
    build.py --root <monorepo-root> --instance <kebab-name> --remove <relpath>

Exit 0 on success / 1 on an invalid condition of entry..
"""
import argparse, json, os, re, shutil, sys

SCOPES = ("core", "modules", "shared")
ALIASES = {
    "core": "@core/*",
    "modules": "@modules/*",
    "shared": "@shared/*",
}


def valid_kebab(name):
    return bool(re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name or ""))


def in_scope(relpath):
    parts = relpath.split("/")
    return len(parts) >= 1 and parts[0] in SCOPES and not parts[0] in ("shared",) and relpath not in ("shared/design", "shared/api-sdk") and not relpath.startswith(("shared/design/", "shared/api-sdk/"))


def ensure_gitkeep(directory):
    os.makedirs(directory, exist_ok=True)
    gk = os.path.join(directory, ".gitkeep")
    if not os.path.exists(gk):
        with open(gk, "w") as f:
            f.write("")
        return True
    return False


def merge_aliases(tsconfig_path):
    with open(tsconfig_path) as f:
        data = json.load(f)
    paths = data.setdefault("compilerOptions", {}).setdefault("paths", {})
    changed = False
    for scope, alias in ALIASES.items():
        if alias not in paths:
            paths[alias] = ["src/%s/*" % scope]
            changed = True
    if changed:
        with open(tsconfig_path, "w") as f:
            json.dump(data, f, indent=2)
            f.write("\n")
    return changed


def main():
    ap = argparse.ArgumentParser(description="Deterministic builder")
    ap.add_argument("--root", required=True)
    ap.add_argument("--instance", required=True, help="the instance under the root (decided by the orchestrator — how-tos never assume an instance)")
    ap.add_argument("--app-root", required=True,
                help="relative path from the instance root to its app-shell where core/modules/shared and app.routes.ts live (e.g. 'src/app'); decided by the orchestrator, never defaulted")
    args = ap.parse_args()


    root = os.path.abspath(args.root)
    target = os.path.join(root, args.instance)
    app_root_path = os.path.join(target, args.app_root)
    src_root_path = os.path.join(target, os.path.dirname(args.app_root))

    if not os.path.isfile(os.path.join(target, "angular.json")):
        print("FAIL: workspace '%s' not bootstrapped (no angular.json)" % target)
        return 1
    if not valid_kebab(args.instance):
        print("FAIL: instance name '%s' is not kebab-case" % args.instance)
        return 1

    rel = args.add or args.remove
    if not valid_kebab(os.path.basename(rel)):
        print("FAIL: folder name '%s' is not kebab-case" % os.path.basename(rel))
        return 1
    if not in_scope(rel):
        print("FAIL: '%s' out of scope; only src/core, src/modules, src/shared (not design/api-sdk)" % rel)
        return 1

    full = os.path.join(app_root_path, rel)
    made = []
    if args.add:
        if ensure_gitkeep(full):
            made.append("dir/.gitkeep: %s" % rel)
        else:
            made.append("already present: %s" % rel)
    else:
        if os.path.isdir(full):
            shutil.rmtree(full)
            made.append("removed: %s" % rel)
        else:
            made.append("not present: %s" % rel)

    if merge_aliases(os.path.join(target, "tsconfig.json")):
        made.append("tsconfig: aliases ensured")

    for m in made:
        print("made:", m)
    return 0


if __name__ == "__main__":
    sys.exit(main())