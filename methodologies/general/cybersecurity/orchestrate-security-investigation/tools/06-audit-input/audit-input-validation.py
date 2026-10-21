#!/usr/bin/env python3
"""Tool: audit-input-validation
en: Verifies a backend entry point validates input (DTO/class-validator/schema/zod) before
    touching persistence. WARNING when validation is absent on a mutating route.
es: Verifica que un entry point valide input (DTO/class-validator/schema/zod) antes de tocar
    persistencia. WARNING cuando falta validación en una ruta de mutación.
USAGE: audit-input-validation.py <entry-point-file-or-dir>
EXIT:  0 = PASS, 1 = FAIL, 2 = usage
"""

import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import lib  # noqa: E402

VALIDATION = re.compile(r"@Validated|class-validator|@Is[A-Z]|zod|joi|yup|TypeBox|validate\(|@Body\s*\(|@Validate", re.I)
MUTATION = re.compile(r"@(Post|Put|Patch|Delete)\s*\(", re.I)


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
    mutating = 0
    for f in files:
        text = lib.read(f)
        if not MUTATION.search(text):
            continue
        mutating += 1
        if not VALIDATION.search(text):
            findings.append((lib.SEV_WARNING,
                             f"mutating route in {os.path.basename(f)} has no visible input validation (T5)"))
    if mutating == 0:
        print(f"INFO: no mutating routes located in {path} — input-validation audit skipped.")
        return lib.EXIT_PASS
    return lib.emit(findings) if findings else (
        print(f"PASS: {mutating} mutating route(s) in {path} reference validation.") or lib.EXIT_PASS)


if __name__ == "__main__":
    sys.exit(main())