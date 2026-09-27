#!/usr/bin/env python3
"""Context resolver (A2).

Given a task context (technology + artifact kind), finds the matching RULESET and
emits the pseudocode that APPLIES its rules — the context the engine runs.

The RULESET is a named selection of rules; this tool only resolves and expands it
into `INVOKE --rule=<RULE_ID>` lines (no repetition, no procedure in the ruleset).

Usage:
    python3 tools/resolve-context.py --technology angular --applies-to page \\
        [--action audit|create|fix] [--target-var target] [--out context.pseudo]

Exit:
    0 -> emitted; 1 -> no matching ruleset; 2 -> invalid entry condition.
"""

import argparse
import re
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent


def frontmatter(text):
    if not text.startswith("---\n"):
        return {}
    end = text.find("\n---", 4)
    if end == -1:
        return {}
    out = {}
    for line in text[4:end].splitlines():
        m = re.match(r"^([A-Za-z0-9_-]+):\s*(.*)$", line)
        if m:
            out[m.group(1)] = m.group(2).strip()
    return out


def parse_list(raw):
    raw = raw.strip()
    if raw.startswith("[") and raw.endswith("]"):
        raw = raw[1:-1]
    return [x.strip() for x in re.split(r"[,\s]+", raw) if x.strip()]


def main() -> int:
    ap = argparse.ArgumentParser(description="Resolve the RULESET for a context and emit the applying pseudocode.")
    ap.add_argument("--technology", required=True)
    ap.add_argument("--applies-to", required=True)
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--target-var", default="target")
    ap.add_argument("--out")
    args = ap.parse_args()

    rulesets = REPO / "02-technologies" / args.technology / "rulesets"
    if not rulesets.is_dir():
        print(f"FAIL: no rulesets for technology '{args.technology}': {rulesets}")
        return 2

    match = None
    for path in sorted(rulesets.glob("*.md")):
        f = frontmatter(path.read_text(encoding="utf-8"))
        if f.get("technology") == args.technology and f.get("applies-to") == args.applies_to:
            match = (path, f)
            break
    if not match:
        print(f"FAIL: no ruleset for technology='{args.technology}' applies-to='{args.applies_to}'")
        return 1

    path, f = match
    rules = parse_list(f.get("rules", ""))
    lines = []
    for r in rules:
        lines.append(f"INVOKE --rule={r} --action={args.action} --path=${{{args.target_var}}}")
    out = "\n".join(lines) + "\n"
    if args.out:
        Path(args.out).write_text(out, encoding="utf-8")
        print(f"PASS: wrote {args.out} ({len(rules)} rules)")
    else:
        sys.stdout.write(out)
    return 0


if __name__ == "__main__":
    sys.exit(main())
