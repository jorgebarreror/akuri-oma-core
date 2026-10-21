#!/usr/bin/env python3
"""Tool: audit-backend-authz
en: Verifies a backend endpoint/controller references an auth guard or an explicit public
    marker. CRITICAL when a route has neither.
es: Verifica que un endpoint/controller referencie un guard de auth o un marcador explícito
    de público. CRITICAL cuando una ruta no tiene ninguno.
USAGE: audit-backend-authz.py <controller-file-or-dir>
EXIT:  0 = PASS, 1 = FAIL, 2 = usage
"""

import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import lib  # noqa: E402

AUTH_REF = re.compile(r"@UseGuards|@Public|@SkipAuth|@AllowAnon|@AllowPublic|isPublic|@PreAuthorize|@Roles", re.I)
ROUTE = re.compile(r"@(?:Get|Post|Put|Patch|Delete|Head|Options|All)\s*\(\s*['\"][^'\"]*['\"]?\s*\)")
PUBLIC_MARK = re.compile(r"public|open|anonymous|no-auth|anon", re.I)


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
    audited = 0
    for f in files:
        text = lib.read(f)
        routes = ROUTE.findall(text)
        if not routes:
            continue
        audited += len(routes)
        if AUTH_REF.search(text):
            continue
        if PUBLIC_MARK.search(text):
            continue
        findings.append((lib.SEV_CRITICAL,
                         f"endpoint(s) in {os.path.basename(f)} have no auth guard and no public marker (T3)"))
    if audited == 0:
        print(f"INFO: no HTTP routes located in {path} — authz audit skipped for this target.")
        return lib.EXIT_PASS
    return lib.emit(findings) if findings else (
        print(f"PASS: {audited} route(s) in {path} reference auth/public posture.") or lib.EXIT_PASS)


if __name__ == "__main__":
    sys.exit(main())