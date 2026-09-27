#!/usr/bin/env python3
"""Tool: audit-deny-by-default
en: Verifies a Firebase ruleset (firestore.rules / storage.rules) has an explicit deny/`false`
    fallback so that unlisted paths default to denied. One finding per ruleset.
es: Verifica que un ruleset de Firebase tenga un fallback explícito de denegación (`false`)
    para que las rutas no listadas queden denegadas por defecto.
USAGE: audit-deny-by-default.py <ruleset-file>
EXIT:  0 = PASS, 1 = FAIL, 2 = usage
"""

import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import lib  # noqa: E402

DENY_MARKERS = (re.compile(r"\bfalse\b"), re.compile(r"deny", re.I), re.compile(r"return\s+false"))


def main():
    if len(sys.argv) < 2:
        return lib.usage()
    path = sys.argv[1]
    if not os.path.isfile(path):
        return lib.usage(f"'{path}' is not a file")
    text = lib.read(path)
    if not text.strip():
        return lib.finding(lib.SEV_CRITICAL, f"ruleset {path} is empty — no deny-by-default posture")
    for pat in DENY_MARKERS:
        if pat.search(text):
            print(f"PASS: ruleset {path} contains a deny-by-default marker.")
            return lib.EXIT_PASS
    return lib.finding(lib.SEV_CRITICAL,
                       f"ruleset {path} lacks an explicit deny/`false` fallback (deny-by-default)")


if __name__ == "__main__":
    sys.exit(main())