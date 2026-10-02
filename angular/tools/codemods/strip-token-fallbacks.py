#!/usr/bin/env python3
"""strip-token-fallbacks.py — remove literal COLOR FALLBACKS from `var(--ds-…, #hex|rgba())`
across every *.ts under the given path (relies on the design-system tokens existing).
Iterates until stable so nested `var(a, var(b, #hex))` collapse fully."""
import pathlib
import re
import sys

ROOT = pathlib.Path(sys.argv[1])
NEST = re.compile(r"(var\([^()]*?),\s*(?:#[0-9a-fA-F]{3,8}|rgba?\([^()]*\)|hsl[ap]?\([^()]*\))\s*\)")

n = 0
for f in ROOT.rglob("*.ts"):
    t = f.read_text()
    for _ in range(8):
        t2 = NEST.sub(r"\1)", t)
        if t2 == t:
            break
        t = t2
    if t != f.read_text():
        f.write_text(t)
        n += 1
print(f"files with fallbacks stripped: {n}")
