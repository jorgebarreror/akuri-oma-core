#!/usr/bin/env python3
"""Tool: audit-secret-leak
en: Audits that client-visible artifacts and logs contain no secret values and no internal
    detail leakage (stack traces, env names, SQL/GQL fragments). Scans logs, error handlers,
    filters, and public templates.
es: Audita que los artefactos visibles al cliente y los logs no contengan valores secretos ni
    fuga de detalle interno (stack traces, nombres de env, fragmentos SQL/GQL).
USAGE: audit-secret-leak.py <file-or-dir>
EXIT:  0 = PASS, 1 = FAIL, 2 = usage
"""

import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import lib  # noqa: E402

LEAK_TARGETS = (re.compile(r"\.log$", re.I), re.compile(r"(filter|error|exception|middleware)", re.I),
                re.compile(r"(template|view|email|notification)", re.I))
STACK = re.compile(r"at\s+[\w./]+:\d+:\d+|Traceback|in\s+\w+\s*\(|STACK", re.I)
SQLGQL = re.compile(r"(select|insert|update|delete)\s+.*\bfrom\b|mutation\s+\w+\s*\(", re.I)
ENVLEAK = re.compile(r"process\.env\.?[A-Z_]*|os\.environ|FIREBASE_|GOOGLE_|DATABASE_URL", re.I)


def main():
    if len(sys.argv) < 2:
        return lib.usage()
    path = sys.argv[1]
    files = [path] if os.path.isfile(path) else (
        [os.path.join(path, f) for f in sorted(os.listdir(path))
         if not f.startswith(".")] if os.path.isdir(path) else [])
    if not files:
        return lib.usage(f"'{path}' is neither a file nor a directory")
    findings = []
    for f in files:
        text = lib.read(f)
        rows = lib.scan_text(text, path=f)
        findings.extend(rows)
        if STACK.search(text):
            findings.append((lib.SEV_WARNING, f"stack-trace-like content in {f} (internal detail leak, T7)"))
        if SQLGQL.search(text) and ("@log" in text or "error" in text.lower()):
            findings.append((lib.SEV_WARNING, f"SQL/GQL fragment in error/log path of {f} (T7)"))
    return lib.emit(findings) if findings else (
        print(f"PASS: no secret/internal-detail leak in {path}.") or lib.EXIT_PASS)


if __name__ == "__main__":
    sys.exit(main())