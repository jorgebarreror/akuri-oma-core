#!/usr/bin/env python3
"""Tool: scan-dependencies
en: Enumerates the Firebase/Google-Cloud dependency surface (firebase-admin, firebase,
    @firebase/*, google-cloud/*, Data Connect clients) from lockfiles and writes the JSON
    inventory. Detects dependency-present-but-missing, not version drift (that is audit-pinned-deps).
es: Enumera la superficie de dependencias Firebase/Google-Cloud desde los lockfiles y escribe
    el inventario JSON. No detecta drift de versión (eso es audit-pinned-deps).
USAGE: scan-dependencies.py <repo> [--out <deps.json>]
EXIT:  0 = PASS, 1 = FAIL (no Firebase/GCP deps found on a declared Firebase stack), 2 = usage
"""

import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import lib  # noqa: E402

FIREBASE_PATTERNS = (
    re.compile(r"firebase-admin"), re.compile(r"^firebase$"), re.compile(r"@firebase/"),
    re.compile(r"google-cloud/"), re.compile(r"@google-cloud/"), re.compile(r"firebase-functions"),
    re.compile(r"@dataconnect"), re.compile(r"@invesnetwork/dataconnect"),
)


def parse_package_json(path):
    deps = {}
    try:
        with open(path, "r", encoding="utf-8") as fh:
            data = json.load(fh)
    except (OSError, ValueError):
        return deps
    for section in ("dependencies", "devDependencies", "peerDependencies"):
        for name, ver in (data.get(section) or {}).items():
            deps[name] = ver
    return deps


def collect(repo):
    found = {}
    lockfiles = []
    for rel in lib.walk_files(repo, globs=["*.json", "pnpm-lock.yaml", "yarn.lock"]):
        if rel.endswith("package.json"):
            for name, ver in parse_package_json(os.path.join(repo, rel)).items():
                if any(p.match(name) for p in FIREBASE_PATTERNS):
                    found.setdefault(name, []).append(ver)
        elif rel.endswith(("pnpm-lock.yaml", "yarn.lock", "package-lock.json")):
            lockfiles.append(rel)
    return {"deps": [{"name": n, "versions": sorted(set(v))} for n, v in found.items()],
            "lockfiles": lockfiles}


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
    inv = collect(repo)
    if out:
        lib.save_json(out, inv)
        print(f"INFO|deps -> {out} ({len(inv['deps'])} Firebase/GCP packages)")
    for d in inv["deps"]:
        print(f"INFO|dep {d['name']} {d['versions']}")
    for lf in inv["lockfiles"]:
        print(f"INFO|lockfile {lf}")
    if not inv["deps"]:
        return lib.finding(lib.SEV_WARNING, "no Firebase/GCP dependency located in lockfiles")
    return lib.EXIT_PASS


if __name__ == "__main__":
    sys.exit(main())