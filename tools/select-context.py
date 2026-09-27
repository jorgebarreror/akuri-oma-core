#!/usr/bin/env python3
"""Select, from all the corpus, the RULES and DOCUMENTS that affect an action.

Given an action context (an instance + an artifact kind), it returns the selected set:
the RULESET (rules that must hold), the CONSTRUCTOR (the how-to that builds it), the
PATTERNS (implementation/architecture patterns), the module's TOOLS, and the governing
specs — everything that affects this action, and nothing that does not.

Usage:
    python3 tools/select-context.py --instance invesnetwork/frontend/invesnetwork-platform \\
        --target-kind page [--technology angular] [--json]

Exit: 0 selected; 1 unresolved.
"""

import argparse
import json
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


def instance_row(instance_id):
    parts = instance_id.split("/")
    if len(parts) != 3:
        return None
    project, layer, stem = parts
    path = REPO / "03-projects" / project / "02-instance-pool" / layer / f"{stem}.md"
    if not path.exists():
        return None
    f = frontmatter(path.read_text(encoding="utf-8"))
    return {"id": instance_id, "project": project, "layer": layer,
            "technology": f.get("technology"), "target": f.get("path"),
            "repo_location": f.get("repo-location"), "file": str(path.relative_to(REPO)),
            "ruleset": parse_list(f.get("ruleset", ""))}


def rules_of_ruleset(rid):
    for p in REPO.glob(f"**/rulesets/{rid}.ruleset.md"):
        if "node_modules" in p.parts:
            continue
        return parse_list(frontmatter(p.read_text(encoding="utf-8")).get("rules", ""))
    return []


def rule_doc(rule):
    for p in REPO.glob(f"**/{rule}.md"):
        if "node_modules" in p.parts:
            continue
        f = frontmatter(p.read_text(encoding="utf-8"))
        if f.get("doc-type") == "RULE":
            gate = f.get("gate")
            return {"id": rule, "doc": str(p.relative_to(REPO)),
                    "gate": str((p.parent / gate).relative_to(REPO)) if gate else None}
    return {"id": rule, "doc": None, "gate": None}


def find_constructor(technology, target_kind):
    pattern = re.compile(rf"create-{re.escape(target_kind)}")
    for barrel in sorted((REPO / "02-technologies" / technology).glob("*/how-to/barrel.yaml")):
        lines = barrel.read_text(encoding="utf-8").splitlines()
        for i, ln in enumerate(lines):
            if pattern.search(ln) and ln.rstrip().endswith(":"):
                doc = build = None
                for l2 in lines[i + 1:i + 4]:
                    m = re.match(r"\s+doc:\s*(\S+)", l2)
                    if m:
                        doc = str((barrel.parent / m.group(1)).resolve().relative_to(REPO))
                    m = re.match(r"\s+build:\s*(\S+)", l2)
                    if m:
                        build = str((barrel.parent / m.group(1)).resolve().relative_to(REPO))
                return {"howto": doc, "build": build, "module": str(barrel.parent.parent.relative_to(REPO))}
    return None


def find_patterns(technology):
    out = []
    for d in sorted((REPO / "02-technologies" / technology).glob("*pattern*")):
        if d.is_dir():
            for p in sorted(d.rglob("*.md")):
                if p.name != "README.md":
                    out.append(str(p.relative_to(REPO)))
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Select the rules and documents that affect an action.")
    ap.add_argument("--instance", required=True)
    ap.add_argument("--target-kind", default="page")
    ap.add_argument("--technology")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()

    row = instance_row(args.instance)
    if not row:
        print(f"FAIL: instance not found: {args.instance}")
        return 1
    tech = args.technology or row["technology"]

    rules, seen = [], set()
    for rid in row["ruleset"]:
        for r in rules_of_ruleset(rid):
            if r not in seen:
                seen.add(r)
                rules.append(r)

    selection = {
        "action": f"create {args.target_kind}",
        "instance": row,
        "rules": [rule_doc(r) for r in rules],
        "constructor": find_constructor(tech, args.target_kind),
        "patterns": find_patterns(tech),
    }

    if args.json:
        print(json.dumps(selection, indent=2))
    else:
        print(f"action: create {args.target_kind}   instance: {row['id']} ({tech})")
        print("rules:")
        for r in selection["rules"]:
            print(f"  - {r['id']}  ({r['doc']})")
        c = selection["constructor"]
        print(f"constructor: {c['howto'] if c else '(none)'}")
        print(f"patterns: {len(selection['patterns'])}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
