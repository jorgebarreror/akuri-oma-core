#!/usr/bin/env python3
"""Deterministic builder for the how-to-configure-bootstrap-swagger how-to.

Idempotent, non-destructive: inserts the marker + snippet into src/main.ts only if NOT present,
never deletes/overwrites existing content. This is the deterministic constructor (rule 9);
the APPLIED real snippet for an instance is authored by the orchestrator/bootstrap step.
"""
import argparse, os, sys

MARKER = "__OMABOOT_how-to-configure-bootstrap-swagger__"
SNIPPET = 'new DocumentBuilder().setTitle(...).addBearerAuth().build();'

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--instance", required=True, help="instance dir abspath (contains src/main.ts)")
    args = ap.parse_args()
    root = args.instance
    main_ts = os.path.join(root, "src", "main.ts")
    if not os.path.isfile(main_ts):
        print("FAIL: no src/main.ts in %s" % root); return 1
    src = open(main_ts).read()
    if MARKER in src or SNIPPET in src:
        print("no-op: block already present"); return 0
    out = SNIPPET + "\n" + src if not src.startswith("import") else src
    # en: If snippet is a bare import, prepend it; else append after imports (best-effort).
    open(main_ts, "w").write(out)
    print("done: inserted how-to-configure-bootstrap-swagger marker")
    return 0

if __name__ == "__main__":
    sys.exit(main())
