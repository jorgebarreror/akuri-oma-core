#!/usr/bin/env python3
"""Select, from all the corpus (A2 + technology PACKS), the RULES and DOCUMENTS that
affect an action: RULESET, CONSTRUCTOR (how-to), PATTERNS, module TOOLS."""

import argparse
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _packs import REPO, PackResolutionError, pack_chain, pack_dir, search_dirs  # noqa: E402
from _akuri import instance_file  # noqa: E402


def frontmatter(text):
    if not text.startswith("---\n"):
        return {}
    end = text.find("\n---", 4)
    return {} if end == -1 else {m.group(1): m.group(2).strip()
                                 for m in (re.match(r"^([A-Za-z0-9_-]+):\s*(.*)$", ln)
                                           for ln in text[4:end].splitlines()) if m}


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
    path = instance_file(project, layer, stem)
    if path is None:
        return None
    f = frontmatter(path.read_text(encoding="utf-8"))
    return {"id": instance_id, "project": project, "layer": layer, "technology": f.get("technology"),
            "target": f.get("path"), "repo_location": f.get("repo-location"),
            "file": str(path.relative_to(REPO)) if path.is_relative_to(REPO) else str(path),
            "ruleset": parse_list(f.get("ruleset", ""))}


def rules_of_ruleset(rid):
    for base in search_dirs():
        for p in base.glob(f"**/rulesets/{rid}.ruleset.md"):
            if "node_modules" in p.parts:
                continue
            return parse_list(frontmatter(p.read_text(encoding="utf-8")).get("rules", ""))
    return []


def rule_doc(rule):
    for base in search_dirs():
        for p in base.glob(f"**/{rule}.md"):
            if "node_modules" in p.parts:
                continue
            f = frontmatter(p.read_text(encoding="utf-8"))
            if f.get("doc-type") == "RULE":
                gate = f.get("gate")
                return {"id": rule, "doc": str(p),
                        "gate": str((p.parent / gate).resolve()) if gate else None}
    return {"id": rule, "doc": None, "gate": None}


def find_constructor(packs, target_kind):
    pattern = re.compile(rf"create-{re.escape(target_kind)}")
    for pack in packs:
      for barrel in sorted(pack.glob("*/how-to/barrel.yaml")):
        lines = barrel.read_text(encoding="utf-8").splitlines()
        for i, ln in enumerate(lines):
            if pattern.search(ln) and ln.rstrip().endswith(":"):
                doc = build = None
                for l2 in lines[i + 1:i + 4]:
                    m = re.match(r"\s+doc:\s*(\S+)", l2)
                    if m:
                        doc = str((barrel.parent / m.group(1)).resolve())
                    m = re.match(r"\s+build:\s*(\S+)", l2)
                    if m:
                        build = str((barrel.parent / m.group(1)).resolve())
                return {"howto": doc, "build": build, "module": str(barrel.parent.parent)}
    return None


def find_patterns(packs):
    out = []
    for pack in packs:
        for d in sorted(pack.glob("*pattern*")):
            if d.is_dir():
                for p in sorted(d.rglob("*.md")):
                    if p.name != "README.md":
                        out.append(str(p))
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

    try:
        packs = pack_chain(tech, project=row["project"], require_declared=True)
    except PackResolutionError as exc:
        print(f"FAIL: {exc}")
        return 1
    pack = packs[0]

    selection = {"action": f"create {args.target_kind}", "instance": row,
                 "rules": [rule_doc(r) for r in rules],
                 "constructor": find_constructor(packs, args.target_kind),
                 "patterns": find_patterns(packs),
                 "pack": str(pack),
                 "includes": [str(p) for p in packs[1:]]}
    if args.json:
        print(json.dumps(selection, indent=2))
    else:
        print(f"action: create {args.target_kind}   instance: {row['id']} ({tech})")
        print("rules:", [r["id"] for r in selection["rules"]])
        print("constructor:", selection["constructor"]["howto"] if selection["constructor"] else "(none)")
        print(f"patterns: {len(selection['patterns'])}   pack: {selection['pack']}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
