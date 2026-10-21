#!/usr/bin/env python3
"""Tool: audit-wildcard-allow
en: Verifies a Firebase ruleset has no wildcard allow/read/write without a declared scope.
es: Verifica que un ruleset de Firebase no tenga allow/read/write comodín sin alcance declarado.
USAGE: audit-wildcard-allow.py <ruleset-file>
EXIT:  0 = PASS, 1 = FAIL, 2 = usage
"""

import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import lib  # noqa: E402

# Matches `allow read, write: if true` / `allow read: if true` at top level or `match /{wildcard}`.
WILDCARD_ALLOW = re.compile(
    r"allow\s+[a-z_,\s]*?(read|write|create|update|delete)[^;{]*?if\s+(true|request\.auth\s*!=\s*null)",
    re.I | re.S,
)
WILDCARD_MATCH = re.compile(r"match\s*/\{[^}]*\}|\*")


def main():
    if len(sys.argv) < 2:
        return lib.usage()
    path = sys.argv[1]
    if not os.path.isfile(path):
        return lib.usage(f"'{path}' is not a file")
    text = lib.read(path)
    findings = []
    for m in WILDCARD_ALLOW.finditer(text):
        snippet = m.group(0).replace("\n", " ")[:80]
        findings.append((lib.SEV_CRITICAL, f"wildcard allow in {path}: `{snippet}`"))
    if not findings:
        # heuristic: a bare `allow read, write: if true` (only "true") is the classic wildcard.
        for m in re.finditer(r"allow\s+read,\s*write[^;{]*?if\s+true", text, re.I | re.S):
            findings.append((lib.SEV_CRITICAL,
                             f"unscoped read/write allow in {path}: `{m.group(0).replace(chr(10), ' ')[:80]}`"))
    return lib.emit(findings) if findings else (print(f"PASS: no wildcard allow in {path}.") or lib.EXIT_PASS)


if __name__ == "__main__":
    sys.exit(main())