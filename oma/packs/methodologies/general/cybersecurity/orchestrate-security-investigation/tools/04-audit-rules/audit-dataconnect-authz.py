#!/usr/bin/env python3
"""Tool: audit-dataconnect-authz
en: Verifies that Data Connect operations (dataconnect.yaml / *.gql connectors) declare
    authorization (auth()/custom claims) instead of public-by-default mutations.
es: Verifica que las operaciones de Data Connect declaren autorización (auth()/custom claims)
    en lugar de mutaciones públicas por defecto.
USAGE: audit-dataconnect-authz.py <dataconnect.yaml-or-gql>
EXIT:  0 = PASS, 1 = FAIL, 2 = usage
"""

import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import lib  # noqa: E402

AUTH_MARKERS = (re.compile(r"auth\.uid", re.I), re.compile(r"auth\s*\(|auth\s*\(", re.I),
                re.compile(r"customClaims|claims", re.I), re.compile(r"express", re.I))
MUTATION_VERBS = re.compile(r"\b(mutation|insert|update|upsert|delete)\b", re.I)


def main():
    if len(sys.argv) < 2:
        return lib.usage()
    path = sys.argv[1]
    if not os.path.isfile(path):
        return lib.usage(f"'{path}' is not a file")
    text = lib.read(path)
    # only meaningful when the file declares mutations/queries
    if not MUTATION_VERBS.search(text) and "execute" not in text.lower():
        print(f"INFO: {path} has no obvious operation surface — nothing to authorize.")
        return lib.EXIT_PASS
    for pat in AUTH_MARKERS:
        if pat.search(text):
            print(f"PASS: {path} references an auth/claims check.")
            return lib.EXIT_PASS
    return lib.finding(lib.SEV_CRITICAL,
                       f"Data Connect surface {path} has mutations/operations without declared auth/claims")


if __name__ == "__main__":
    sys.exit(main())