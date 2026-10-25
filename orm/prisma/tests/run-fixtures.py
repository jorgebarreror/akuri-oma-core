#!/usr/bin/env python3
"""Fixture runner for the honest Prisma gates (stdlib only).

Each case is a mini tree plus expected.json ({"exit": N}). The case directory name
selects the gate:
  a1-*        -> check-client-generated-at-build.py
  a2-*        -> check-client-binary-shipped.py
  a3-*        -> check-no-db-push-in-deploy.py
  a4-*        -> check-migrations-exist.py
  gen-*       -> check-generator-pinned-output.py
  bounded-*   -> check-bounded-queries.py
  pgbouncer-* -> check-pgbouncer-transaction-pooler.py

Prints a matrix and exits 0 only when every exit code matches; for pgbouncer cases
it also asserts the output never contains the literal credential "secret".
"""

import json
import subprocess
import sys
from pathlib import Path

PACK = Path(__file__).resolve().parent.parent
CASES = Path(__file__).resolve().parent / "cases"
GATES = {
    "a1-": "rules/client/client-generated-at-build/deterministic/check-client-generated-at-build.py",
    "a2-": "rules/client/client-binary-shipped/deterministic/check-client-binary-shipped.py",
    "a3-": "rules/migration/no-db-push-in-deploy/deterministic/check-no-db-push-in-deploy.py",
    "a4-": "rules/migration/migrations-exist/deterministic/check-migrations-exist.py",
    "gen-": "rules/client/generator-pinned-output/deterministic/check-generator-pinned-output.py",
    "bounded-": "rules/runtime/bounded-queries/deterministic/check-bounded-queries.py",
    "pgbouncer-": "rules/connection/pgbouncer-transaction-pooler/deterministic/check-pgbouncer-transaction-pooler.py",
}
SECRET = "secret"


def gate_for(name: str):
    for prefix, rel in GATES.items():
        if name.startswith(prefix):
            return PACK / rel
    return None


def main() -> int:
    rows, ok = [], True
    for case in sorted(p for p in CASES.iterdir() if p.is_dir()):
        gate = gate_for(case.name)
        expected_path = case / "expected.json"
        if gate is None or not expected_path.is_file():
            rows.append((case.name, "-", "-", "-", "FAIL (bad fixture)"))
            ok = False
            continue
        expected = json.loads(expected_path.read_text(encoding="utf-8"))["exit"]
        proc = subprocess.run(
            [sys.executable, str(gate), "--path", str(case)],
            capture_output=True,
            text=True,
        )
        actual = proc.returncode
        output = proc.stdout + proc.stderr
        passed = actual == expected
        if case.name.startswith("pgbouncer-"):
            # The fixture path itself contains "secret"; scrub it so the assertion
            # only catches the credential leaking from the .env value.
            scan = output.replace(case.name, "<case>")
            if SECRET in scan:
                passed = False
        ok = ok and passed
        rows.append(
            (
                case.name,
                gate.name,
                str(expected),
                str(actual),
                "PASS" if passed else "FAIL",
            )
        )

    widths = [max(len(r[i]) for r in rows + [("case", "gate", "want", "got", "result")])
              for i in range(5)]
    header = ("case", "gate", "want", "got", "result")
    print("  ".join(h.ljust(w) for h, w in zip(header, widths)))
    print("  ".join("-" * w for w in widths))
    for row in rows:
        print("  ".join(c.ljust(w) for c, w in zip(row, widths)))
    print(f"\n{'PASS' if ok else 'FAIL'}: {sum(r[4] == 'PASS' for r in rows)}/{len(rows)} fixtures matched")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
