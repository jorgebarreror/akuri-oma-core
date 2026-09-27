#!/usr/bin/env python3
"""Context resolver (A2).

Composes the applicable RULES by reference and emits the pseudocode that applies
them — the context the engine runs.

Sources (union, de-duplicated, no repetition):
  1. methodology rulesets  01-methodologies/**/rulesets/*.ruleset.md  (technology-agnostic)
  2. technology ruleset    02-technologies/<tech>/rulesets/*.ruleset.md
  3. project ruleset       03-projects/<project>/rulesets/*.ruleset.md  (optional, extra rules)

A RULESET only DECLARES which rules apply; this tool resolves the selection and
expands it into `INVOKE --rule=<RULE_ID>` lines.

Usage:
    python3 tools/resolve-context.py --technology angular --applies-to page \\
        [--project invesnetwork] [--action audit|create|fix] [--target-var target] [--out ctx.pseudo]

Exit: 0 emitted; 1 no matching ruleset; 2 invalid entry condition.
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


def gather(pattern, tech, applies):
    rules = []
    for path in sorted(REPO.glob(pattern)):
        f = frontmatter(path.read_text(encoding="utf-8"))
        if f.get("technology", "") not in ("", tech):
            continue
        if f.get("applies-to", "") != applies:
            continue
        rules += parse_list(f.get("rules", ""))
    return rules


def main() -> int:
    ap = argparse.ArgumentParser(description="Compose the RULESET for a context and emit the applying pseudocode.")
    ap.add_argument("--technology", required=True)
    ap.add_argument("--applies-to", required=True)
    ap.add_argument("--project")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--target-var", default="target")
    ap.add_argument("--out")
    args = ap.parse_args()

    rules = []
    rules += gather("01-methodologies/**/rulesets/*.ruleset.md", args.technology, args.applies_to)
    rules += gather(f"02-technologies/{args.technology}/rulesets/*.ruleset.md", args.technology, args.applies_to)
    if args.project:
        rules += gather(f"03-projects/{args.project}/rulesets/*.ruleset.md", args.technology, args.applies_to)

    seen, ordered = set(), []
    for r in rules:
        if r not in seen:
            seen.add(r)
            ordered.append(r)

    if not ordered:
        print(f"FAIL: no ruleset for technology='{args.technology}' applies-to='{args.applies_to}'"
              + (f" project='{args.project}'" if args.project else ""))
        return 1

    lines = [f"INVOKE --rule={r} --action={args.action} --path=${{{args.target_var}}}" for r in ordered]
    out = "\n".join(lines) + "\n"
    if args.out:
        Path(args.out).write_text(out, encoding="utf-8")
        print(f"PASS: wrote {args.out} ({len(ordered)} rules)")
    else:
        sys.stdout.write(out)
    return 0


if __name__ == "__main__":
    sys.exit(main())
