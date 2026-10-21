#!/usr/bin/env python3
"""DETERMINISTIC TOOL: doc-discover (informational).

Lists epics, their transversals and the project's local rules under a corpus root.

Usage:
    python3 tools/discover-corpus.py --root <corpus> [--json]

Exit:
    0 -> found (or empty corpus) ; 1 -> root missing
"""

import argparse
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from doc_lib import find_local_rules, load_rules_yaml, parse_frontmatter, read_file  # noqa: E402


def main() -> int:
    parser = argparse.ArgumentParser(description="Discover epics/transversals/local rules.")
    parser.add_argument("--root", required=True, help="Corpus root.")
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args()

    root = Path(args.root).resolve()
    if not root.is_dir():
        print(f"FAIL: corpus root not found: {root}")
        return 1

    epics_dir = root / "epics"
    epics = []
    if epics_dir.is_dir():
        for e in sorted(epics_dir.iterdir()):
            if not e.is_dir():
                continue
            index = e / "README.md"
            fm = parse_frontmatter(read_file(index)) if index.exists() else {}
            transversals = []
            for t in sorted(e.glob("transversal-*.md")):
                tfm = parse_frontmatter(read_file(t))
                transversals.append({
                    "transversal": tfm.get("transversal", t.stem.replace("transversal-", "")),
                    "layers": tfm.get("layers", ""),
                    "routes": tfm.get("routes", ""),
                    "models": tfm.get("models", ""),
                    "file": str(t.relative_to(root)),
                })
            epics.append({
                "epic": fm.get("epic", e.name),
                "project": fm.get("project", ""),
                "transversals": transversals,
                "file": str(index.relative_to(root)) if index.exists() else None,
            })

    rules_dir = find_local_rules(root)
    rules = None
    if rules_dir:
        lr = load_rules_yaml(rules_dir)
        rules = {
            "dir": str(rules_dir),
            "project": lr.get("project", ""),
            "stack": lr.get("stack", {}),
            "required-sections": lr.get("required-sections", []),
            "required-frontmatter": lr.get("required-frontmatter", []),
            "checks": [c.name for c in rules_dir.glob("check-*.py")],
        }

    if args.json:
        print(json.dumps({"root": str(root), "epics": epics, "local-rules": rules}, indent=2))
        return 0

    print(f"corpus-root: {root}")
    if rules:
        print(f"local-rules: {rules['dir']} (project={rules['project']}, "
              f"sections={rules['required-sections']}, frontmatter={rules['required-frontmatter']}, "
              f"checks={rules['checks']})")
    if not epics:
        print("epics: none")
        return 0
    for e in epics:
        print(f"epic: {e['epic']} (project={e['project']})")
        for t in e["transversals"]:
            print(f"  - {t['transversal']:24s} layers={t['layers']}")
    return 0


if __name__ == "__main__":
    sys.exit(main())