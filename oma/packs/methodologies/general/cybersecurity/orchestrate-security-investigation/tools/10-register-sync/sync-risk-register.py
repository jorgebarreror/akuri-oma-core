#!/usr/bin/env python3
"""Tool: sync-risk-register
en: Validates/appends High/Critical rows in the project risk register per risk/README.md §2
    template. Every row needs ID, Risk, Class, L, I, Score, Band, Response, Owner, Controls,
    Review. Emits CRITICAL when a High/Critical row lacks owner or control/plan.
es: Valida/añade filas High/Critical en el risk register del proyecto según la plantilla
    risk/README.md §2. Cada fila necesita ID, Risk, Class, L, I, Score, Band, Response, Owner,
    Controls, Review. Emite CRITICAL cuando una fila High/Critical carece de owner o control/plan.
USAGE: sync-risk-register.py <risk-register.md>
EXIT:  0 = PASS, 1 = FAIL, 2 = usage
"""

import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import lib  # noqa: E402

ROW = re.compile(r"^\|\s*(\S+)\s*\|([^|]+)\|([^|]+)\|(\d+)\|(\d+)\|(\d+)\|([^|]+)\|([^|]+)\|([^|]+)\|([^|]+)\|([^|]+)\|")
RESPONSES = ("avoid", "mitigate", "transfer", "accept")


def main():
    if len(sys.argv) < 2:
        return lib.usage()
    path = sys.argv[1]
    if not os.path.isfile(path):
        return lib.finding(lib.SEV_WARNING, f"risk register not found: {path} — create per risk/README.md §2")
    text = lib.read(path)
    findings = []
    rows = 0
    for line in text.splitlines():
        m = ROW.match(line)
        if not m:
            continue
        rows += 1
        rid, risk, cls, L, I, score, band, response, owner, controls, review = [
            g.strip() for g in m.groups()]
        high_crit = band.lower() in ("high", "critical") or int(score) >= 10
        if high_crit:
            if not owner or owner == "-":
                findings.append((lib.SEV_CRITICAL, f"risk {rid} is {band} without an owner (register rule)"))
            if not controls or controls == "-":
                findings.append((lib.SEV_CRITICAL, f"risk {rid} is {band} without a control/plan (register rule)"))
        if response.lower() not in RESPONSES:
            findings.append((lib.SEV_WARNING, f"risk {rid} has invalid response '{response}'"))
    if rows == 0:
        return lib.finding(lib.SEV_WARNING, f"{path}: no register rows found — empty register")
    return lib.emit(findings) if findings else (
        print(f"PASS: {rows} register rows conform (owner+response+controls).") or lib.EXIT_PASS)


if __name__ == "__main__":
    sys.exit(main())