#!/usr/bin/env python3
"""DETERMINISTIC TOOL: doc-check-transversal (gate, N01..N10 + local rules).

Validates ONE transversal document: frontmatter contract, ordered integral sections,
description triad, machine-checkable rules, concrete persistence/backend, ADL sketch
(N08), traceability (N09) and LOCAL CONFORMANCE (N10).

Usage:
    python3 tools/check-transversal.py --path <transversal.md> [--rules <dir>] [--action audit]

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
    BASE_FIELDS,
    DESC_KEYS,
    SECTIONS,
    SECTIONS_EN,
    SECTIONS_ES,
    TRANSVERSAL_EXTRA,
    find_local_rules,
    load_rules_yaml,
    ordered_sections,
    parse_frontmatter,
    read_file,
    resolve_epic_folder,
    resolve_transversal_path,
    run_adl_check,
    run_local_checks,
    run_pseudo_check,
    section_at,
    section_positions,
)


def main() -> int:
    parser = argparse.ArgumentParser(description="Gate a transversal document (N01..N10 + local).")
    parser.add_argument("--path", required=True, help="Transversal document path.")
    parser.add_argument("--rules", default=None, help="Explicit local rules dir (else auto-discovered).")
    parser.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    args = parser.parse_args()

    path = Path(args.path)
    fails = []
    warns = []

    if not path.exists():
        print(f"FAIL: transversal not found: {path}")
        return 1
    text = read_file(path)
    fm = parse_frontmatter(text)

    # N01 frontmatter contract
    if not fm:
        fails.append("N01: missing or malformed frontmatter")
    else:
        for f in BASE_FIELDS:
            if f not in fm:
                fails.append(f"N01: missing base frontmatter field '{f}'")
        if fm.get("doc-type") != "TRANSVERSAL":
            fails.append(f"N01: doc-type must be TRANSVERSAL (got {fm.get('doc-type')!r})")
        for f in TRANSVERSAL_EXTRA:
            if f not in fm:
                fails.append(f"N01: missing TRANSVERSAL frontmatter field '{f}'")

    # N03 integral coverage, in order (bilingual: English set or Spanish set)
    present = ordered_sections(text)
    expected = list(SECTIONS_EN)
    if present[: len(expected)] != expected and present[: len(expected)] != list(SECTIONS_ES):
        fails.append(
            f"N03: sections must appear in order {expected} (or Spanish {SECTIONS_ES}); got {present[:len(expected)]}"
        )
    positions = section_positions(text)

    # N04 description triad (section at ordinal 0)
    desc = section_at(present, positions, 0)
    for key in DESC_KEYS:
        if not re.search(rf"(?i){re.escape(key)}", desc):
            fails.append(f"N04: 01-DESCRIPTION missing '{key}'")

    # N05 rules machine-checkable (ordinal 1)
    rules_sec = section_at(present, positions, 1)
    ids = re.findall(r"(?im)^\s*[-*]\s*\**\s*`?([A-Za-z0-9_.-]+?\.R\d{2})`?", rules_sec)
    if not ids:
        warns.append("N05: no rule-ids found in 02-RULES (expected <epic>.<transversal>.R<NN>)")
    seen = set()
    for rid in ids:
        if rid in seen:
            fails.append(f"N05: duplicate rule-id '{rid}'")
        seen.add(rid)
    m = re.search(r"(?im)^\s*(?:[-*]\s*\**\s*)?mechanism:\s*\**\s*(.+)$", rules_sec)
    if m:
        mech = (path.parent / m.group(1).strip()).resolve()
        if not mech.exists():
            fails.append(f"N05: referenced mechanism not found: {mech}")
        else:
            ok, msg = run_pseudo_check(mech)
            if not ok:
                fails.append(f"N05: mechanism {mech.name} FAIL: {msg}")

    # N06 persistence concrete (ordinal 2)
    persist = section_at(present, positions, 2)
    for model in _fm_list(fm, "models"):
        if not re.search(rf"(?i)\b{re.escape(model)}\b", persist):
            fails.append(f"N06: model '{model}' declared in frontmatter but absent in 03-PERSISTENCE")

    # N07 backend concrete (ordinal 3)
    backend = section_at(present, positions, 3)
    for route in _fm_list(fm, "routes"):
        if not re.search(re.escape(route), backend):
            fails.append(f"N07: route '{route}' declared in frontmatter but absent in 04-BACKEND")

    # N08 ADL sketch (ordinal 5). A transversal with no visual surface declares the
    # explicit exemption `sketch: none` AND drops `frontend-visual` from `layers`;
    # declaring the layer while claiming no sketch is a contradiction.
    visual = section_at(present, positions, 5)
    layers = [x.lower() for x in _fm_list(fm, "layers")]
    m = re.search(r"(?im)^\s*(?:[-*]\s*\**\s*)?sketch:\s*\**\s*(.+)$", visual)
    raw = m.group(1).strip().strip("`*").strip() if m else ""
    if raw.lower() in ("none", "no-aplica", "no aplica", "n/a", "ninguno"):
        if "frontend-visual" in layers:
            fails.append(
                "N08: 'sketch: none' requires removing 'frontend-visual' from layers "
                f"(declared layers: {', '.join(layers)})"
            )
        else:
            warns.append("N08: no visual surface declared (sketch: none)")
    elif not raw:
        fails.append("N08: 06-FRONTEND-VISUAL must declare 'sketch: <path>' (or 'sketch: none')")
    else:
        sketch = (path.parent / raw).resolve()
        if not sketch.exists():
            fails.append(f"N08: sketch not found: {sketch}")
        else:
            ok, msg = run_adl_check(sketch)
            if not ok:
                fails.append(f"N08: ADL sketch {sketch.name} FAIL: {msg}")
            else:
                warns.append(f"N08: ADL sketch validated ({sketch.name})")

    # N09 traceability + layers (ordinal 7)
    trace = section_at(present, positions, 7)
    if "bottom-up" not in trace.lower() and "inverse" not in trace.lower():
        warns.append("N09: 08-TRACEABILITY should contain a bottom-up/inverse trace")
    covered = set(present)
    for layer in _fm_list(fm, "layers"):
        if not any(layer in sid.lower() for sid in covered):
            fails.append(f"N09: declared layer '{layer}' has no corresponding section")

    # N10 local conformance
    local_used = False
    rules_dir = Path(args.rules).resolve() if args.rules else None
    if rules_dir is None:
        # <corpus>/epics/<epic>/transversal.md -> corpus root is two levels up from the epic.
        epic_folder = path.parent
        corpus_root = epic_folder.parent.parent if epic_folder.parent.name == "epics" else epic_folder
        rules_dir = find_local_rules(corpus_root)
    if rules_dir and (rules_dir / "rules.yaml").exists():
        local_used = True
        lr = load_rules_yaml(rules_dir)
        for extra in lr.get("required-sections", []):
            if extra not in present:
                fails.append(f"N10 (local {rules_dir.name}): required section '{extra}' missing")
        for extra in lr.get("required-frontmatter", []):
            if extra not in fm:
                fails.append(f"N10 (local {rules_dir.name}): required frontmatter field '{extra}' missing")
        fails.extend(run_local_checks(rules_dir, path))
    elif args.rules:
        fails.append(f"N10: explicit rules dir has no rules.yaml: {rules_dir}")

    for w in warns:
        print(f"WARN: {w}")
    if fails:
        for f in fails:
            print(f"FAIL: {f}")
        print(f"RESULT: FAIL ({len(fails)} errors) — {path}")
        return 1
    suffix = " + local" if local_used else ""
    print(f"PASS: transversal conforms (N01..N10{suffix}) — {path}")
    return 0


def _fm_list(fm: dict, key: str) -> list[str]:
    raw = fm.get(key, "")
    if raw.startswith("[") and raw.endswith("]"):
        raw = raw[1:-1]
    return [x.strip().strip("'\"") for x in re.split(r"[,\s]+", raw) if x.strip()]


if __name__ == "__main__":
    sys.exit(main())