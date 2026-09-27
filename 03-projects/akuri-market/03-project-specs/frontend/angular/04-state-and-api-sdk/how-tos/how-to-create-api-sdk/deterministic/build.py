#!/usr/bin/env python3
"""Deterministic BUILDER for how-to-create-api-sdk — ARCHITECTURE ONLY.

Creates the api-sdk SKELETON under src/shared/api-sdk/: orval.config.ts
(declaring the contract wiring input/output), generated/ placeholder and an
index.ts barrel stub. Does NOT run orval, does NOT probe the backend, does NOT
install deps — that is the ENGINEERING of how-to-populate-api-sdk.

Idempotent, non-destructive.

Usage:
    build.py --root <monorepo-root> --instance <kebab-name> [--url <openapi-json>]

Exit 0 on success / 1 on an invalid condition of entry.
"""
import argparse, os, re, sys

DEFAULT_URL = "http://localhost:3000/api-json"


def valid_kebab(name):
    return bool(re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name or ""))


def ensure(path, content):
    if os.path.exists(path):
        return False
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as f:
        f.write(content)
    return True


def main():
    ap = argparse.ArgumentParser(description="Deterministic builder")
    ap.add_argument("--root", required=True)
    ap.add_argument("--instance", required=True, help="the instance under the root (decided by the orchestrator — how-tos never assume an instance)")
    ap.add_argument("--url", required=True, help="the backend OpenAPI json URL for the api-sdk (input data — never defaulted; the orchestrator asks where it lives)")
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
    if not os.path.isdir(sdk_dir):
        print("FAIL: layout not applied; src/shared/api-sdk missing in %s" % target)
        return 1
    if not valid_kebab(args.instance):
        print("FAIL: instance name '%s' is not kebab-case" % args.instance)
        return 1

    config = (
        "import { defineConfig } from 'orval';\n\n"
        "export default defineConfig({\n"
        "  akuri-back: {\n"
        "    input: { target: '%s' },\n"
        "    output: { target: './generated' },\n"
        "  },\n"
        "});\n" % args.url
    )
    barrel = "export * from './generated';\n"

    made = []
    made += ["orval.config.ts"] if ensure(os.path.join(sdk_dir, "orval.config.ts"), config) else []
    made += ["generated/.gitkeep"] if ensure(os.path.join(sdk_dir, "generated", ".gitkeep"), "") else []
    made += ["index.ts"] if ensure(os.path.join(sdk_dir, "index.ts"), barrel) else []

    if made:
        for m in made:
            print("made:", m)
    else:
        print("PASS: api-sdk skeleton already conformant, nothing to do")
    return 0


if __name__ == "__main__":
    sys.exit(main())