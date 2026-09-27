#!/usr/bin/env python3
"""Deterministic BUILDER for how-to-layout-angular-instance.

Creates the canonical akuri-front layout (src/core, src/modules, src/shared with
api-sdk + design/*) with .gitkeep on empty leaves, and merges the tsconfig path
aliases (@core, @modules, @shared) idempotently. Non-destructive: never deletes
or overwrites existing files, never duplicates an alias.

Usage:
    build.py --root <monorepo-root> --instance <kebab-name>

Exit 0 on success / 1 on an invalid condition of entry.
"""
import argparse, json, os, re, sys

LAYOUT = [
    "src/app/core",
    "src/app/modules",
    "src/app/shared/api-sdk",
    "src/app/shared/design/tokens",
    "src/app/shared/design/system",
    "src/app/shared/design/fonts",
    "src/app/shared/design/components",
    "src/app/shared/design/components/layout",
    "src/app/shared/design/showcase",
]

ALIASES = {
    "@core/*": "src/app/core/*",
    "@modules/*": "src/app/modules/*",
    "@shared/*": "src/app/shared/*",
}


def valid_kebab(name):
    return bool(re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name or ""))


def ensure_gitkeep(directory):
    os.makedirs(directory, exist_ok=True)
    gk = os.path.join(directory, ".gitkeep")
    if not os.path.exists(gk):
        with open(gk, "w") as f:
            f.write("")
        return True
    return False


def strip_jsonc_comments(text):
    text = re.sub(r"/\*.*?\*/", "", text, flags=re.DOTALL)
    text = re.sub(r"(?m)^\s*//.*$", "", text)
    return text


def merge_aliases(tsconfig_path):
    with open(tsconfig_path) as f:
        text = f.read()
    header = ""
    m = re.match(r"^\s*(/\*.*?\*/)\s*", text, flags=re.DOTALL)
    if m:
        header = m.group(1) + "\n"
    clean = strip_jsonc_comments(text)
    data = json.loads(clean)
    paths = data.setdefault("compilerOptions", {}).setdefault("paths", {})
    changed = False
    for alias, target in ALIASES.items():
        if alias not in paths:
            paths[alias] = [target]
            changed = True
    if not changed:
        return False
    # Regenerate the file deterministically, preserving Angular's comment header.
    with open(tsconfig_path, "w") as f:
        f.write(header + json.dumps(data, indent=2, ensure_ascii=False) + "\n")
    return True


def main():
    ap = argparse.ArgumentParser(description="Deterministic akuri-front layout builder")
    ap.add_argument("--root", required=True)
    ap.add_argument("--instance", required=True, help="the instance under the root (decided by the orchestrator — how-tos never assume an instance)")
    args = ap.parse_args()

    root = os.path.abspath(args.root)
    target = os.path.join(root, args.instance)
    if not os.path.isfile(os.path.join(target, "angular.json")):
        print("FAIL: workspace '%s' not bootstrapped (no angular.json)" % target)
        return 1
    if not os.path.isfile(os.path.join(target, "src", "main.ts")):
        print("FAIL: workspace '%s' has no src/main.ts" % target)
        return 1
    if not valid_kebab(args.instance):
        print("FAIL: instance name '%s' is not kebab-case" % args.instance)
        return 1

    made = []
    for d in LAYOUT:
        if ensure_gitkeep(os.path.join(target, d)):
            made.append("dir/.gitkeep: %s" % d)

    tsconfig = os.path.join(target, "tsconfig.json")
    if os.path.isfile(tsconfig):
        if merge_aliases(tsconfig):
            made.append("tsconfig: paths %s" % ", ".join(sorted(ALIASES)))
    else:
        print("FAIL: tsconfig.json missing at %s" % tsconfig)
        return 1

    if made:
        for m in made:
            print("made:", m)
    else:
        print("PASS: layout already conformant, nothing to do")
    return 0


if __name__ == "__main__":
    sys.exit(main())