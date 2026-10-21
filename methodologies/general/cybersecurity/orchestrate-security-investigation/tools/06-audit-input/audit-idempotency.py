#!/usr/bin/env python3
"""Tool: audit-idempotency
en: Verifies an entry point enforces an idempotency key where declared (replay protection).
    WARNING when a mutating route accepts no idempotency key at all.
es: Verifica que un entry point imponga una idempotency key donde está declarada (protección
    anti-replay). WARNING cuando una ruta de mutación no acepta ninguna.
USAGE: audit-idempotency.py <entry-point-file-or-dir>
EXIT:  0 = PASS, 1 = FAIL, 2 = usage
"""

import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import lib  # noqa: E402

IDEM = re.compile(r"idempoten|Idempoten|transmission_id|request_id|Idempotency-Key|dedup|replay", re.I)
MUTATION = re.compile(r"@(Post|Put|Patch|Delete)\s*\(", re.I)
SCORE_LIKE = re.compile(r"score|transmission|payment|reward|claim|credits?|deduction", re.I)


def main():
    if len(sys.argv) < 2:
        return lib.usage()
    path = sys.argv[1]
    files = [path] if os.path.isfile(path) else (
        [os.path.join(path, f) for f in sorted(os.listdir(path))
         if f.endswith((".ts", ".js", ".py", ".php"))] if os.path.isdir(path) else [])
    if not files:
        return lib.usage(f"'{path}' is neither a file nor a code directory")
    findings = []
    for f in files:
        text = lib.read(f)
        if not MUTATION.search(text):
            continue
        # Replay matters most where money/points/rewards move.
        if not SCORE_LIKE.search(text):
            continue
        if not IDEM.search(text):
            findings.append((lib.SEV_WARNING,
                             f"money/points-relevant route in {os.path.basename(f)} lacks an idempotency key (T4)"))
    return lib.emit(findings) if findings else (
        print("PASS: idempotency declared on money/points-relevant mutations.") or lib.EXIT_PASS)


if __name__ == "__main__":
    sys.exit(main())