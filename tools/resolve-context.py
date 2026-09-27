#!/usr/bin/env python3
"""Context resolver (A2).

Composes the applicable RULES by reference and emits a SELF-CONTAINED context:
  - <out>.pseudo       the pseudocode (INVOKE --rule=...) the engine runs
  - <out>.barrel.yaml  the barrel mapping each rule to its gate (from each rule doc)

Two ways to select the rules:

1. By CONTEXT (technology + applies-to + optional project):
   methodology rulesets + technology ruleset + project ruleset (union, de-duplicated).

2. By INSTANCE (an A2 instance-pool doc id `<project>/<layer>/<stem>`):
   the union of the rules of the RULESETs that the instance DECLARES in its `ruleset`
   field — i.e., the rules that govern that concrete A3 implementation.

Usage:
    python3 tools/resolve-context.py --technology angular --applies-to page [--project p] --out ctx
    python3 tools/resolve-context.py --instance invesnetwork/frontend/invesnetwork-platform --out ctx

Exit: 0 emitted; 1 no ruleset / unresolved; 2 invalid entry condition.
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


def rules_of_ruleset(rid):
    for p in REPO.glob(f"**/rulesets/{rid}.ruleset.md"):
        if "node_modules" in p.parts:
            continue
        return parse_list(frontmatter(p.read_text(encoding="utf-8")).get("rules", ""))
    return []


def instance_rules(instance_id):
    parts = instance_id.split("/")
    if len(parts) != 3:
        return None  # need <project>/<layer>/<stem>
    project, layer, stem = parts
    path = REPO / "03-projects" / project / "02-instance-pool" / layer / f"{stem}.md"
    if not path.exists():
        # accept an explicit doc path too
        alt = REPO / instance_id if not instance_id.endswith(".md") else REPO / instance_id
        path = alt if alt.exists() else path
    if not path.exists():
        return None
    rulesets = parse_list(frontmatter(path.read_text(encoding="utf-8")).get("ruleset", ""))
    rules = []
    for rid in rulesets:
        rules += rules_of_ruleset(rid)
    return rules


def find_rule(rule):
    for p in REPO.glob(f"**/{rule}.md"):
        if "node_modules" in p.parts:
            continue
        f = frontmatter(p.read_text(encoding="utf-8"))
        if f.get("doc-type") == "RULE":
            return p, f
    return None, {}


def emit(rules, out, action, target_var):
    seen, ordered = set(), []
    for r in rules:
        if r not in seen:
            seen.add(r)
            ordered.append(r)
    if not ordered:
        return False
    tools = []
    for r in ordered:
        path, f = find_rule(r)
        gate = f.get("gate", "")
        if not path or not gate:
            print(f"FAIL: rule not found or has no gate: {r}")
            return False
        gate_abs = (path.parent / gate).resolve()
        if not gate_abs.exists():
            print(f"FAIL: gate does not exist for {r}: {gate_abs}")
            return False
        tools.append((r, gate_abs))

    base = Path(out)
    pseudo = base.with_suffix(".pseudo")
    barrel = base.with_suffix(".barrel.yaml")
    pseudo.write_text("\n".join(
        f"INVOKE --rule={r} --action={action} --path=${{{target_var}}}" for r in ordered) + "\n",
        encoding="utf-8")
    b = ["---", "schemaVersion: 1", "barrel: context", "tools:"]
    for r, gate_abs in tools:
        b += [f"  {r}:", f"    path: {gate_abs}", "    runtime: python3"]
    b.append("rules:")
    for r, _ in tools:
        b += [f"  {r}:", f"    gate: {r}", "    actions: [create, audit, fix]"]
    b.append("---")
    barrel.write_text("\n".join(b) + "\n", encoding="utf-8")
    print(f"PASS: wrote {pseudo.name} + {barrel.name} ({len(ordered)} rules)")
    return True


def main() -> int:
    ap = argparse.ArgumentParser(description="Compose the RULESET for a context/instance and emit a self-contained context.")
    ap.add_argument("--technology")
    ap.add_argument("--applies-to")
    ap.add_argument("--project")
    ap.add_argument("--instance", help="An instance id <project>/<layer>/<stem> (or a doc path).")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--target-var", default="target")
    ap.add_argument("--out", required=True)
    args = ap.parse_args()

    if args.instance:
        rules = instance_rules(args.instance)
        if rules is None:
            print(f"FAIL: instance not found: {args.instance}")
            return 1
    elif args.technology and args.applies_to:
        rules = []
        rules += gather("01-methodologies/**/rulesets/*.ruleset.md", args.technology, args.applies_to)
        rules += gather(f"02-technologies/{args.technology}/rulesets/*.ruleset.md", args.technology, args.applies_to)
        if args.project:
            rules += gather(f"03-projects/{args.project}/rulesets/*.ruleset.md", args.technology, args.applies_to)
    else:
        print("FAIL: provide --instance, or --technology + --applies-to")
        return 2

    return 0 if emit(rules, args.out, args.action, args.target_var) else 1


if __name__ == "__main__":
    sys.exit(main())
