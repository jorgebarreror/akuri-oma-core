#!/usr/bin/env python3
"""Context resolver (A2).

Composes the applicable RULES by reference and emits a SELF-CONTAINED context:
  - <out>.pseudo       the pseudocode (INVOKE --rule=...) the engine runs
  - <out>.barrel.yaml  the barrel mapping each rule to its gate (built from each
                       rule document's declared `gate`)

Sources (union, de-duplicated, no repetition):
  1. methodology rulesets  01-methodologies/**/rulesets/*.ruleset.md  (technology-agnostic)
  2. technology ruleset    02-technologies/<tech>/rulesets/*.ruleset.md
  3. project ruleset       03-projects/<project>/rulesets/*.ruleset.md  (optional, extra rules)

Usage:
    python3 tools/resolve-context.py --technology angular --applies-to page \\
        [--project invesnetwork] [--action audit|create|fix] --out ctx

Exit: 0 emitted; 1 no matching ruleset or unresolved rule; 2 invalid entry condition.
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
    return [x.strip().strip('"') for x in re.split(r"[,\s]+", raw) if x.strip()]


def gather(pattern, tech, applies):
    rules = []
    for path in sorted(REPO.glob(pattern)):
        if "node_modules" in path.parts:
            continue
        f = frontmatter(path.read_text(encoding="utf-8"))
        if f.get("technology", "") not in ("", "any", tech):
            continue
        if f.get("applies-to", "") != applies:
            continue
        rules += parse_list(f.get("rules", ""))
    return rules


def find_rule(rule):
    for p in REPO.glob(f"**/{rule}.md"):
        if "node_modules" in p.parts:
            continue
        f = frontmatter(p.read_text(encoding="utf-8"))
        if f.get("doc-type") == "RULE":
            return p, f
    return None, {}


def main() -> int:
    ap = argparse.ArgumentParser(description="Compose the RULESET for a context and emit a self-contained context.")
    ap.add_argument("--technology", required=True)
    ap.add_argument("--applies-to", required=True)
    ap.add_argument("--project")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--target-var", default="target")
    ap.add_argument("--out", required=True, help="Base path; writes <out>.pseudo and <out>.barrel.yaml")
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

    tools, rrules = [], []
    for r in ordered:
        path, f = find_rule(r)
        gate = f.get("gate", "")
        if not path or not gate:
            print(f"FAIL: rule not found or has no gate: {r}")
            return 1
        gate_abs = (path.parent / gate).resolve()
        if not gate_abs.exists():
            print(f"FAIL: gate does not exist for {r}: {gate_abs}")
            return 1
        tools.append((r, gate_abs))

    base = Path(args.out)
    pseudo = base.with_suffix(".pseudo")
    barrel = base.with_suffix(".barrel.yaml")

    lines = [f"INVOKE --rule={r} --action={args.action} --path=${{{args.target_var}}}" for r in ordered]
    pseudo.write_text("\n".join(lines) + "\n", encoding="utf-8")

    b = ["---", "schemaVersion: 1", "barrel: context", "tools:"]
    for r, gate_abs in tools:
        b += [f"  {r}:", f"    path: {gate_abs}", "    runtime: python3"]
    b.append("rules:")
    for r, _ in tools:
        b += [f"  {r}:", f"    gate: {r}", "    actions: [create, audit, fix]"]
    b.append("---")
    barrel.write_text("\n".join(b) + "\n", encoding="utf-8")

    print(f"PASS: wrote {pseudo.name} + {barrel.name} ({len(ordered)} rules)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
