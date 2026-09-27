#!/usr/bin/env python3
"""Deterministic BUILDER for how-to-init-angular-workspace.

Runs the REAL Angular CLI to scaffold the akuri-front workspace, or reports the
instance is already present (idempotence). Never guesses: verifies the CLI is
resolvable, the root exists, the instance name is kebab-case and the target is
absent before invoking `ng new`.

Usage:
    build.py --root <monorepo-root> --instance <kebab-name>

Exit 0 on success / 1 on an invalid condition of entry.
"""
import argparse, os, re, shutil, subprocess, sys

STYLE = "css"


def resolve_cli():
    g = shutil.which("ng")
    if g: return g
    local = os.path.join(os.getcwd(), "node_modules", ".bin", "ng")
    if os.path.exists(local): return local
    return None


def valid_kebab(name):
    return bool(re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name or ""))


def main():
    ap = argparse.ArgumentParser(description="Deterministic Angular workspace builder")
    ap.add_argument("--root", required=True)
    ap.add_argument("--instance", required=True, help="the instance under the root (decided by the orchestrator — how-tos never assume an instance)")
    args = ap.parse_args()

    cli = resolve_cli()
    if not cli:
        print("FAIL: no Angular CLI found (global ng / node_modules/.bin/ng); run npm i -D @angular/cli first")
        return 1
    root = os.path.abspath(args.root)
    if not os.path.isdir(root):
        print("FAIL: root '%s' does not exist" % root)
        return 1
    if not valid_kebab(args.instance):
        print("FAIL: instance name '%s' is not kebab-case" % args.instance)
        return 1

    target = os.path.join(root, args.instance)
    if os.path.exists(os.path.join(target, "angular.json")):
        print("PASS: workspace '%s' already bootstrapped, nothing to do" % target)
        return 0
    if os.path.exists(target):
        print("FAIL: target '%s' exists but has no angular.json; fix manually" % target)
        return 1

    cmd = [cli, "new", args.instance, "--style=%s" % STYLE, "--standalone",
           "--routing", "--skip-git", "--package-manager=npm"]
    r = subprocess.run(cmd, cwd=root, capture_output=True, text=True, timeout=600)
    out = (r.stdout or "") + (r.stderr or "")
    if r.returncode != 0:
        print("FAIL: ng new exited %d\n%s" % (r.returncode, out[-2000:]))
        return 1
    if not os.path.isfile(os.path.join(target, "src", "main.ts")):
        print("FAIL: ng new reported success but src/main.ts is missing\n%s" % out[-1000:])
        return 1
    print("made: workspace %s (ng new --style=css --standalone --routing --skip-git)" % target)
    return 0


if __name__ == "__main__":
    sys.exit(main())