#!/usr/bin/env python3
"""Tool: scan-secrets
en: Scans the tracked repository for secret material (service-account JSON, private keys,
    high-entropy credential assignments, google-services.json). Emits CRITICAL/WARNING/INFO.
es: Escanea el repo por material secreto (service-account JSON, claves privadas, asignaciones
    de credenciales de alta entropía, google-services.json).
USAGE: scan-secrets.py <repo> [--out <secrets.json>]
EXIT:  0 = PASS, 1 = FAIL (secret material found), 2 = usage
"""

import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import lib  # noqa: E402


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
    rows = []
    hits = []
    for rel in lib.walk_files(repo):
        text = lib.read(os.path.join(repo, rel))
        if not text:
            continue
        for sev, msg in lib.scan_text(text, path=rel):
            rows.append((sev, msg))
            hits.append({"file": rel, "severity": sev, "message": msg})
    if out:
        lib.save_json(out, {"hits": hits, "count": len(hits)})
    return lib.emit(rows) if rows else (print("PASS: no secret material in tracked files.") or lib.EXIT_PASS)


if __name__ == "__main__":
    sys.exit(main())