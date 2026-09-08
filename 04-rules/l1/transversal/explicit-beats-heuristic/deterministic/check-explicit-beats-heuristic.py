#!/usr/bin/env python3
"""Deterministic checker for the explicit-beats-heuristic L1 rule.

Guarantee (L1 rule 9): a classification that a gate enforces MUST be declared
explicitly on the artifact; inference (context/naming/structure) may only
propose, never authorize. A gate that requires a declaration and finds none
MUST fail and report the artifact as undeclared.

Usage:
  check-explicit-beats-heuristic.py <schema-dir-or-file>
    0 PASS  /  1 FAIL

For Data Connect schema files (.gql): every `type X @table(...)` must carry an
explicit `# @akuri-class: <principal|maestro|detalle|secundaria>` marker in the
comment block immediately above it. Absence of the marker => FAIL.
"""
import glob
import os
import re
import sys

CLASSES = {"principal", "maestro", "detalle", "maestro-detalle", "secundaria"}


def find_schema_targets(arg):
    """Resolve a file or directory to the .gql files to audit."""
    if os.path.isdir(arg):
        return sorted(glob.glob(os.path.join(arg, "*.gql")))
    if os.path.isfile(arg) and arg.endswith(".gql"):
        return [arg]
    return []


def audit_file(path):
    """Return (type_name, has_marker, marker_value) for each @table in the file."""
    text = open(path, encoding="utf-8").read()
    results = []
    for m in re.finditer(r"type\s+(\w+)\s+@table\(name:\s*\"([^\"]+)\"[^)]*\)\s*\{", text):
        type_name = m.group(1)
        pre = text[: m.start()]
        marker = None
        ml = list(re.finditer(r"^\s*#\s*@akuri-class:\s*([\w-]+)\s*$", pre, re.M))
        if ml:
            cand = ml[-1]
            if not re.search(r"@table\(name", pre[cand.end():]):
                marker = cand.group(1).lower()
        results.append((type_name, marker))
    return results


def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check-explicit-beats-heuristic.py <schema-dir|file.gql>")
        return 1
    target = sys.argv[1]
    files = find_schema_targets(target)
    if not files:
        print("FAIL: no .gql schema files found at %s" % target)
        return 1

    violations = []
    tables = 0
    for f in files:
        for type_name, marker in audit_file(f):
            tables += 1
            if marker is None:
                violations.append((f, type_name, "no @akuri-class marker"))
            elif marker not in CLASSES:
                violations.append((f, type_name, "invalid @akuri-class: %s" % marker))

    if violations:
        print("FAIL: %d of %d @table entities lack an explicit, valid @akuri-class" %
              (len(violations), tables))
        for f, t, why in violations[:30]:
            print("  %s  %s  %s" % (os.path.basename(f), t, why))
        if len(violations) > 30:
            print("  ... +%d more" % (len(violations) - 30))
        return 1

    print("PASS: %d @table entities all carry an explicit, valid @akuri-class" % tables)
    return 0


if __name__ == "__main__":
    sys.exit(main())