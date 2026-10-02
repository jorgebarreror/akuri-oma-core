#!/usr/bin/env python3
"""Tool: scan-firebase-surfaces
en: Locates the Firebase/Google-Cloud surfaces of a repo and writes the asset inventory JSON
    consumed by later steps. Surfaces: firebase.json, firestore.rules, storage.rules,
    dataconnect.yaml (+ connectors), firestore.indexes.json, google-services.json, cloud functions.
es: Localiza las superficies Firebase/Google-Cloud de un repo y escribe el inventario JSON de
    activos consumido por pasos posteriores.
USAGE: scan-firebase-surfaces.py <repo> [--out <inventory.json>]
EXIT:  0 = PASS, 1 = FAIL, 2 = usage
"""

import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import lib  # noqa: E402


def collect(repo):
    assets = {"surfaces": [], "declared_stack": []}
    for rel in lib.walk_files(repo):
        base = os.path.basename(rel)
        if base in ("firebase.json", "firestore.rules", "storage.rules",
                    "dataconnect.yaml", "firestore.indexes.json", "google-services.json"):
            assets["surfaces"].append(rel)
        elif rel.endswith(".gql") and "/dataconnect/" in "/" + rel.replace("\\", "/"):
            assets["surfaces"].append(rel)
        elif rel.endswith(("01-tech-stack/README.md", "00-manifest/00-project-manifest.md")):
            assets["declared_stack"].append(rel)
    return assets


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--out")]
    out = None
    if "--out" in sys.argv:
        i = sys.argv.index("--out")
        out = sys.argv[i + 1] if i + 1 < len(sys.argv) else None
    if not args:
        return lib.usage()
    repo = args[0]
    if not os.path.isdir(repo):
        return lib.usage(f"'{repo}' is not a directory")
    assets = collect(repo)
    if out:
        lib.save_json(out, assets)
        print(f"INFO|inventory -> {out} ({len(assets['surfaces'])} surfaces)")
    for s in assets["surfaces"]:
        print(f"INFO|surface {s}")
    if not assets["surfaces"]:
        return lib.finding(lib.SEV_WARNING, "no Firebase surface located in <repo>")
    return lib.EXIT_PASS


if __name__ == "__main__":
    sys.exit(main())