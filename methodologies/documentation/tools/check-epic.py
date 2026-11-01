#!/usr/bin/env python3
"""DETERMINISTIC TOOL: doc-check-epic (gate N02 + epic index + every transversal).

Validates an epic: folder + README index (doc-type EPIC, transversals list), every
listed transversal exists and passes doc-check-transversal, and the local rules hold.

Usage:
    python3 tools/check-epic.py --root <corpus> --epic <slug> [--action audit]

Exit:
    0 -> PASS
    1 -> FAIL
"""

import argparse
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from doc_lib import (  # noqa: E402
    EPIC_EXTRA,
    BASE_FIELDS,
    find_local_rules,
    load_rules_yaml,
    parse_frontmatter,
    read_file,
    resolve_epic_folder,
    resolve_transversal_path,
    run_local_checks,
)


def main() -> int:
    parser = argparse.ArgumentParser(description="Gate an epic (index + transversals + local).")
    parser.add_argument("--root", required=True, help="Corpus root (folder containing epics/).")
    parser.add_argument("--epic", required=True, help="Epic slug.")
    parser.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    args = parser.parse_args()

    root = Path(args.root).resolve()
    epic_folder = resolve_epic_folder(root, args.epic)
    fails = []
    warns = []

    if not epic_folder.is_dir():
        print(f"FAIL: epic folder not found: {epic_folder}")
        return 1

    index = epic_folder / "README.md"
    if not index.exists():
        print(f"FAIL: epic index not found: {index}")
        return 1

    fm = parse_frontmatter(read_file(index))
    if not fm:
        fails.append("N01: epic index has no frontmatter")
    else:
        for f in BASE_FIELDS:
            if f not in fm:
                fails.append(f"N01: epic index missing '{f}'")
        if fm.get("doc-type") != "EPIC":
            fails.append(f"N01: epic index doc-type must be EPIC (got {fm.get('doc-type')!r})")
        for f in EPIC_EXTRA:
            if f not in fm:
                fails.append(f"N01: epic index missing EPIC field '{f}'")

    # transversals list
    raw = fm.get("transversals", "")
    if raw.startswith("[") and raw.endswith("]"):
        raw = raw[1:-1]
    transversals = [x.strip().strip("'\"") for x in re.split(r"[,\s]+", raw) if x.strip()]
    if not transversals:
        fails.append("N02: epic index declares no transversals")

    for t in transversals:
        tpath = resolve_transversal_path(epic_folder, t)
        if not tpath.exists():
            fails.append(f"N02: listed transversal missing: {tpath}")
            continue
        proc = __import__("subprocess").run(
            [sys.executable, str(Path(__file__).resolve().parent / "check-transversal.py"),
             "--path", str(tpath)],
            capture_output=True, text=True,
        )
        out = (proc.stdout or proc.stderr).strip()
        if proc.returncode != 0:
            fails.append(f"N02: transversal '{t}' FAIL:\n{out[-1200:]}")
        else:
            warns.append(f"transversal '{t}' PASS")

    # local rules at corpus level
    local_used = False
    rules_dir = find_local_rules(root)
    if rules_dir and (rules_dir / "rules.yaml").exists():
        local_used = True
        lr = load_rules_yaml(rules_dir)
        fails.extend(run_local_checks(rules_dir, index))

    for w in warns:
        print(f"WARN: {w}")
    if fails:
        for f in fails:
            print(f"FAIL: {f}")
        print(f"RESULT: FAIL ({len(fails)} errors) — epic {args.epic}")
        return 1
    suffix = " + local" if local_used else ""
    print(f"PASS: epic {args.epic} conforms (index + {len(transversals)} transversals{suffix})")
    return 0


if __name__ == "__main__":
    sys.exit(main())