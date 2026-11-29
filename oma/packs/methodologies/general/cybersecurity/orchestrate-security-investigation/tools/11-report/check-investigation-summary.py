#!/usr/bin/env python3
"""Tool: check-investigation-summary
en: Validates that a snapshot 00-summary.md follows the orchestrator report language:
    header, method reference, gate verdict, per-step REPORT blocks, findings table, threat map.
es: Valida que un 00-summary.md de snapshot siga el lenguaje de reporte del orquestador:
    cabecera, referencia al método, veredicto del gate, bloques REPORT por paso, tabla de
    hallazgos, threat map.
USAGE: check-investigation-summary.py <snapshot>/00-summary.md
EXIT:  0 = PASS, 1 = FAIL, 2 = usage
"""

import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import lib  # noqa: E402

REQ = [
    (re.compile(r"#\s+.*(Security Investigation|security-investigation)", re.I), "snapshot header missing"),
    (re.compile(r"orchestrate-security-investigation\.md", re.I), "method reference missing"),
    (re.compile(r"(verdict|gate|PASS|FAIL|exit)", re.I), "gate verdict missing"),
    (re.compile(r"REPORT STEP", re.I), "per-step REPORT blocks missing"),
    (re.compile(r"(findings|CRITICAL|WARNING|severity)", re.I), "findings table missing"),
    (re.compile(r"(T[1-8]|threat|score|L\s*\||band)", re.I), "threat map missing"),
]


def main():
    if len(sys.argv) < 2:
        return lib.usage()
    path = sys.argv[1]
    if not os.path.isfile(path):
        return lib.usage(f"'{path}' is not a file")
    text = lib.read(path)
    missing = [msg for pat, msg in REQ if not pat.search(text)]
    if missing:
        for m in missing:
            print(f"FAIL: {m}")
        return lib.EXIT_FAIL
    print("PASS: snapshot summary follows the orchestrator report language.")
    return lib.EXIT_PASS


if __name__ == "__main__":
    sys.exit(main())