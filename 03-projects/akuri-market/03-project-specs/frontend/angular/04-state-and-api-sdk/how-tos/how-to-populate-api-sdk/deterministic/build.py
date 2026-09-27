#!/usr/bin/env python3
"""Deterministic BUILDER for how-to-populate-api-sdk — ENGINEERING.

Generates the REAL typed api-sdk client for akuri-front from the akuri-back
OpenAPI JSON via orval. Prerequisite: the api-sdk SKELETON exists
(orval.config.ts + index.ts from how-to-create-api-sdk). Probes the backend URL
(unless --offline), ensures orval devDep, runs orval into generated/.

Idempotent, non-destructive (regeneration overwrites generated/ only).

Usage:
    build.py --root <monorepo-root> --instance <kebab-name> [--url <openapi-json>] [--offline]

Exit 0 on success / 1 on an invalid condition of entry.
"""
import argparse, json, os, re, subprocess, sys

DEFAULT_URL = "http://localhost:3000/api-json"
ORVAL_VER = "^8"


def valid_kebab(name):
    return bool(re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name or ""))


def probe_url(url):
    try:
        r = subprocess.run(["curl", "-sS", "-o", "/dev/null", "-w", "%{http_code}", "--max-time", "10", url],
                           capture_output=True, text=True, timeout=20)
        return r.returncode == 0 and r.stdout.strip() in ("200", "304")
    except (OSError, subprocess.TimeoutExpired):
        return False


def main():
    ap = argparse.ArgumentParser(description="Deterministic builder")
    ap.add_argument("--root", required=True)
    ap.add_argument("--instance", required=True, help="the instance under the root (decided by the orchestrator — how-tos never assume an instance)")
    ap.add_argument("--url", required=True, help="the backend OpenAPI json URL for the api-sdk (input data — never defaulted; the orchestrator asks where it lives)")
    ap.add_argument("--offline", action="store_true")
    ap.add_argument("--app-root", required=True,
                help="relative path from the instance root to its app-shell where core/modules/shared and app.routes.ts live (e.g. 'src/app'); decided by the orchestrator, never defaulted")
    args = ap.parse_args()


    root = os.path.abspath(args.root)
    target = os.path.join(root, args.instance)
    app_root_path = os.path.join(target, args.app_root)
    src_root_path = os.path.join(target, os.path.dirname(args.app_root))

    sdk_dir = os.path.join(app_root_path, "shared", "api-sdk")
    if not os.path.isfile(os.path.join(target, "angular.json")):
        print("FAIL: workspace '%s' not bootstrapped (no angular.json)" % target)
        return 1
    if not os.path.isfile(os.path.join(sdk_dir, "orval.config.ts")):
        print("FAIL: api-sdk skeleton missing; run how-to-create-api-sdk first (orval.config.ts absent)")
        return 1
    if not valid_kebab(args.instance):
        print("FAIL: instance name '%s' is not kebab-case" % args.instance)
        return 1

    if not args.offline and not probe_url(args.url):
        print("FAIL: BACKEND-UNREACHABLE at %s (akuri-back must be running)" % args.url)
        return 1

    made = []
    pkg = os.path.join(target, "package.json")
    with open(pkg) as f:
        data = json.load(f)
    dev = data.setdefault("devDependencies", {})
    if "orval" not in dev:
        dev["orval"] = ORVAL_VER
        with open(pkg, "w") as f:
            json.dump(data, f, indent=2)
            f.write("\n")
        made.append("package.json: devDep orval@^8")

    if not args.offline:
        r = subprocess.run(["npx", "orval"], cwd=sdk_dir, capture_output=True, text=True, timeout=600)
        if r.returncode != 0:
            print("FAIL: orval exited %d\n%s" % (r.returncode, (r.stderr or r.stdout or "")[-1500:]))
            return 1
        gen = os.path.join(sdk_dir, "generated")
        if not os.path.isdir(gen) or not [f for f in os.listdir(gen) if f != ".gitkeep"]:
            print("FAIL: orval reported success but generated/ is empty")
            return 1
        made.append("generated: orval client generated into generated/")
    else:
        made.append("offline: orval run skipped (verification-only)")

    for m in made:
        print("made:", m)
    if not made:
        print("PASS: api-sdk already generated, nothing to do")
    return 0


if __name__ == "__main__":
    sys.exit(main())