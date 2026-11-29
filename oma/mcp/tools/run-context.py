#!/usr/bin/env python3
"""Run a resolved context end-to-end: resolve -> engine -> verdict.

One command: from a task context (technology + artifact kind + optional project)
it resolves the applicable rules, emits the context, runs the akuri-oma engine,
and returns the engine's verdict.

The engine root is located from AKURI_OMA_ENGINE (default:
$AKURI_ROOT/oma/languages/pseudocode); node from AKURI_OMA_NODE (default: node).

Usage:
    python3 tools/run-context.py --technology angular --applies-to page \\
        --target <path> [--project invesnetwork] [--action audit|create|fix]

Exit: the engine's exit (0 PASS / 1 FAIL); 2 invalid entry condition.
"""

import argparse
import os
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
RESOLVE = REPO / "tools" / "resolve-context.py"
ENGINE = Path(os.environ.get(
    "AKURI_OMA_ENGINE",
    str(Path(__file__).resolve().parents[3] / "oma" / "languages" / "pseudocode"),
))
NODE = os.environ.get("AKURI_OMA_NODE", "node")


def main() -> int:
    ap = argparse.ArgumentParser(description="Resolve a context and run the akuri-oma engine.")
    ap.add_argument("--technology")
    ap.add_argument("--applies-to")
    ap.add_argument("--project")
    ap.add_argument("--instance", help="An instance id <project>/<layer>/<stem> (or a doc path).")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--target", required=True)
    ap.add_argument("--emit", default="/tmp/oma-context", help="Base path to keep the generated context.")
    args = ap.parse_args()

    oma = ENGINE / "bin" / "oma.mjs"
    if not oma.exists():
        print(f"FAIL: engine not found: {oma} (set AKURI_OMA_ENGINE)")
        return 2

    cmd = [sys.executable, str(RESOLVE), "--action", args.action, "--out", args.emit]
    if args.instance:
        cmd += ["--instance", args.instance]
    else:
        if not args.technology or not args.applies_to:
            print("FAIL: provide --instance, or --technology + --applies-to")
            return 2
        cmd += ["--technology", args.technology, "--applies-to", args.applies_to]
        if args.project:
            cmd += ["--project", args.project]
    if subprocess.run(cmd).returncode != 0:
        return 1

    return subprocess.run([NODE, str(oma), "run", f"{args.emit}.pseudo",
                           "--barrel", f"{args.emit}.barrel.yaml",
                           "--entry", f"target={args.target}"]).returncode


if __name__ == "__main__":
    sys.exit(main())
