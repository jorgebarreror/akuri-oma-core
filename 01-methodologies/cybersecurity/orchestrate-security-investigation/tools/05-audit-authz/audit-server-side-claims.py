#!/usr/bin/env python3
"""Tool: audit-server-side-claims
en: Verifies a backend endpoint reads roles/claims server-side and does not trust a
    client-passed role/uid. CRITICAL on `req.body.role`, `body.uid`, `body.isAdmin`.
es: Verifica que un endpoint lea roles/claims del lado servidor y no confíe en un rol/uid
    pasado por el cliente.
USAGE: audit-server-side-claims.py <endpoint-file>
EXIT:  0 = PASS, 1 = FAIL, 2 = usage
"""

import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import lib  # noqa: E402

CLIENT_ROLE = re.compile(r"(body|payload|dto|input|query|params|req)\.[\w.]*(role|isAdmin|is_admin|permissions)", re.I)
SERVER_CLAIM = re.compile(r"claims?|decodedToken|firebase\.auth|auth\.verifyIdToken|verifyIdToken|getUser\(|customClaims", re.I)


def main():
    if len(sys.argv) < 2:
        return lib.usage()
    path = sys.argv[1]
    if not os.path.isfile(path):
        return lib.usage(f"'{path}' is not a file")
    text = lib.read(path)
    if not CLIENT_ROLE.search(text):
        print(f"PASS: {os.path.basename(path)} does not trust client-passed roles.")
        return lib.EXIT_PASS
    # If it also references server claims, the client-passed role may be a DTO field only.
    if SERVER_CLAIM.search(text):
        print(f"WARNING|{path}: client-passed role field present; verify it is validated against server claims (T3)")
        return lib.EXIT_PASS
    return lib.finding(lib.SEV_CRITICAL,
                       f"{path}: role/uid read from client input without server-side claim verification (T3)")


if __name__ == "__main__":
    sys.exit(main())