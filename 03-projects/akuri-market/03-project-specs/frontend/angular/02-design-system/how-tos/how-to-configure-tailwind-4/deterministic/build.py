#!/usr/bin/env python3
"""Deterministic BUILDER for how-to-configure-tailwind-4.

Wires Tailwind CSS 4 into an akuri-front workspace: adds devDependencies
(tailwindcss@^4, @tailwindcss/postcss@^4), writes postcss.config.js with the
@tailwindcss/postcss plugin, and ensures src/styles.css starts with
@import "tailwindcss". Idempotent and non-destructive.

Usage:
    build.py --root <monorepo-root> --instance <kebab-name> [--offline]

Exit 0 on success / 1 on an invalid condition of entry.
"""
import argparse, json, os, re, subprocess, sys

POSTCSS = 'export default { plugins: { "@tailwindcss/postcss": {} } };\n'
IMPORT = '@import "tailwindcss";'
DEPS = {"tailwindcss": "^4", "@tailwindcss/postcss": "^4"}


def valid_kebab(name):
    return bool(re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name or ""))


def merge_deps(pkg_path):
    with open(pkg_path) as f:
        data = json.load(f)
    dev = data.setdefault("devDependencies", {})
    changed = False
    for dep, ver in DEPS.items():
        if dep not in dev:
            dev[dep] = ver
            changed = True
    if changed:
        with open(pkg_path, "w") as f:
            json.dump(data, f, indent=2)
            f.write("\n")
    return changed


def ensure_postcss(path):
    if os.path.exists(path):
        return False
    with open(path, "w") as f:
        f.write(POSTCSS)
    return True


def ensure_import(styles_css):
    if not os.path.isfile(styles_css):
        return False, "styles.css missing at %s" % styles_css
    with open(styles_css) as f:
        content = f.read()
    if IMPORT in content:
        return False, None
    new = IMPORT + "\n\n" + content.lstrip("\n")
    with open(styles_css, "w") as f:
        f.write(new)
    return True, None


def main():
    ap = argparse.ArgumentParser(description="Deterministic builder")
    ap.add_argument("--root", required=True)
    ap.add_argument("--instance", required=True, help="the instance under the root (decided by the orchestrator — how-tos never assume an instance)")
    ap.add_argument("--offline", action="store_true")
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

    made = []
    pkg = os.path.join(target, "package.json")
    if merge_deps(pkg):
        made.append("package.json: devDeps %s" % ", ".join(sorted(DEPS)))
    if ensure_postcss(os.path.join(target, "postcss.config.js")):
        made.append("postcss.config.js: @tailwindcss/postcss plugin")
    changed, err = ensure_import(os.path.join(src_root_path, "styles.css"))
    if err:
        print("FAIL:", err)
        return 1
    if changed:
        made.append("styles.css: prepended @import \"tailwindcss\"")

    if not args.offline:
        r = subprocess.run(["npm", "install"], cwd=target, capture_output=True, text=True, timeout=600)
        if r.returncode != 0:
            print("FAIL: npm install exited %d\n%s" % (r.returncode, (r.stderr or "")[-1500:]))
            return 1
        made.append("npm install: tailwindcss@^4 + @tailwindcss/postcss@^4")

    if made:
        for m in made:
            print("made:", m)
    else:
        print("PASS: tailwind-4 wiring already conformant, nothing to do")
    return 0


if __name__ == "__main__":
    sys.exit(main())