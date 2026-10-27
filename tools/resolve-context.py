#!/usr/bin/env python3
"""Context resolver (A2). Composes rules by reference (via technology PACKS) and emits a
self-contained context: <out>.pseudo + <out>.barrel.yaml.

Selection:
  --technology/--applies-to/--project : methodology + technology pack + project rulesets
  --instance <project>/<layer>/<stem>  : the rules the instance declares in its `ruleset`
"""

import argparse
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _packs import REPO, PackResolutionError, pack_dir, search_dirs  # noqa: E402
from _akuri import candidates, instance_file  # noqa: E402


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
    return [x.strip().strip('"') for x in re.split(r"[,\s]+", raw) if x.strip()]


def gather_rulesets(dirpath, tech, applies):
    rules = []
    if not dirpath.is_dir():
        return rules
    for path in sorted(dirpath.glob("*.ruleset.md")):
        f = frontmatter(path.read_text(encoding="utf-8"))
        if f.get("technology", "") not in ("", "any", tech):
            continue
        if f.get("applies-to", "") != applies:
            continue
        rules += parse_list(f.get("rules", ""))
    return rules


def rules_of_ruleset(rid):
    for base in search_dirs():
        for p in base.glob(f"**/rulesets/{rid}.ruleset.md"):
            if "node_modules" in p.parts:
                continue
            return parse_list(frontmatter(p.read_text(encoding="utf-8")).get("rules", ""))
    return []


def instance_rules(instance_id):
    parts = instance_id.split("/")
    if len(parts) != 3:
        return None
    project, layer, stem = parts
    path = instance_file(project, layer, stem)
    if path is None:
        return None
    rulesets = parse_list(frontmatter(path.read_text(encoding="utf-8")).get("ruleset", ""))
    rules = []
    for rid in rulesets:
        rules += rules_of_ruleset(rid)
    return rules


def find_rule(rule):
    for base in search_dirs():
        for p in base.glob(f"**/{rule}.md"):
            if "node_modules" in p.parts:
                continue
            f = frontmatter(p.read_text(encoding="utf-8"))
            if f.get("doc-type") == "RULE":
                return p, f
    return None, {}


def emit(rules, out, action):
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
    base.with_suffix(".pseudo").write_text(
        "\n".join(f"INVOKE --rule={r} --action={action} --path=${{target}}" for r in ordered) + "\n",
        encoding="utf-8")
    b = ["---", "schemaVersion: 1", "barrel: context", "tools:"]
    for r, gate in tools:
        b += [f"  {r}:", f"    path: {gate}", "    runtime: python3"]
    b.append("rules:")
    for r, _ in tools:
        b += [f"  {r}:", f"    gate: {r}", "    actions: [create, audit, fix]"]
    b.append("---")
    base.with_suffix(".barrel.yaml").write_text("\n".join(b) + "\n", encoding="utf-8")
    print(f"PASS: wrote {base.with_suffix('.pseudo').name} ({len(ordered)} rules)")
    return True


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--technology")
    ap.add_argument("--applies-to")
    ap.add_argument("--project")
    ap.add_argument("--instance")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--out", required=True)
    args = ap.parse_args()

    if args.instance:
        rules = instance_rules(args.instance)
        if rules is None:
            print(f"FAIL: instance not found: {args.instance}")
            return 1
    elif args.technology and args.applies_to:
        tech = args.technology
        rules = []
        rules += gather_rulesets(pack_dir("methodologies"), tech, args.applies_to)
        try:
            pack = pack_dir(tech, project=args.project, require_declared=bool(args.project))
        except PackResolutionError as exc:
            print(f"FAIL: {exc}")
            return 1
        rules += gather_rulesets(pack / "rulesets", tech, args.applies_to)
        if args.project:
            for rs_dir in candidates(args.project, "rulesets"):
                rules += gather_rulesets(rs_dir, tech, args.applies_to)
    else:
        print("FAIL: provide --instance, or --technology + --applies-to")
        return 2
    return 0 if emit(rules, args.out, args.action) else 1


if __name__ == "__main__":
    sys.exit(main())
