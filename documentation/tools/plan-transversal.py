#!/usr/bin/env python3
"""DETERMINISTIC TOOL: doc-plan (construction panorama).

Builds the construction panorama from a transversal document: what must be built,
layer by layer, so the same document heads construction. Emits the section coverage,
the referenced routes/models/sketch/mechanism and a per-layer checklist.

Usage:
    python3 tools/plan-transversal.py --path <transversal.md> [--json]

Exit:
    0 -> panorama emitted ; 1 -> document missing/invalid
"""

import argparse
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from doc_lib import (  # noqa: E402
    DESC_KEYS,
    SECTIONS,
    parse_frontmatter,
    read_file,
    section_positions,
)

LAYER_PLAN = {
    "01-DESCRIPCION": ("descripcion", "acceptance: user story, use case and UX/UI experience agreed"),
    "02-REGLAS": ("reglas", "rules encoded (backend validators + frontend guards), ids traced"),
    "03-PERSISTENCIA": ("persistencia", "models/entities + fields + constraints + migration"),
    "04-BACKEND": ("backend", "module + use-cases + endpoints + permissions"),
    "05-FRONTEND-LOGICA": ("frontend-logica", "state/logic + guards + data flow"),
    "06-FRONTEND-VISUAL": ("frontend-visual", "ADL sketch -> Design Plan -> components/layout"),
    "07-EXPERIENCIAS-VISUALES": ("experiencias-visuales", "flows + states + responsive/UX"),
    "08-TRAZABILIDAD": ("trazabilidad", "traceability test: every element maps to this transversal"),
}


def main() -> int:
    parser = argparse.ArgumentParser(description="Emit the construction panorama of a transversal.")
    parser.add_argument("--path", required=True)
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args()

    path = Path(args.path)
    if not path.exists():
        print(f"FAIL: transversal not found: {path}")
        return 1
    text = read_file(path)
    fm = parse_frontmatter(text)
    positions = section_positions(text)

    items = []
    for sid in SECTIONS:
        layer, plan = LAYER_PLAN[sid]
        present = sid in positions
        items.append({
            "section": sid, "layer": layer, "present": present,
            "plan": plan if present else "MISSING — build this section first",
        })

    # references pulled from the doc
    refs = {}
    rules = positions.get("02-REGLAS", "")
    m = re_search(r"mechanism:\s*\**\s*(.+)", rules)
    refs["mechanism"] = m if m else None
    visual = positions.get("06-FRONTEND-VISUAL", "")
    m = re_search(r"sketch:\s*\**\s*(.+)", visual)
    refs["sketch"] = m if m else None
    refs["routes"] = fm_list(fm, "routes")
    refs["models"] = fm_list(fm, "models")

    panorama = {
        "doc": str(path),
        "epic": fm.get("epic"),
        "transversal": fm.get("transversal"),
        "project": fm.get("project"),
        "layers": items,
        "references": refs,
    }
    if args.json:
        print(json.dumps(panorama, indent=2))
        return 0

    print(f"PANORAMA — {panorama['epic']}.{panorama['transversal']} (project={panorama['project']})")
    for it in items:
        mark = "OK " if it["present"] else "MISS"
        print(f"  [{mark}] {it['layer']:22s} {it['plan']}")
    print(f"  refs: sketch={refs['sketch']} mechanism={refs['mechanism']}")
    print(f"        routes={refs['routes']} models={refs['models']}")
    return 0


import re  # noqa: E402


def re_search(pat: str, text: str):
    m = re.search(pat, text)
    return m.group(1).strip() if m else None


def fm_list(fm: dict, key: str):
    raw = fm.get(key, "")
    if raw.startswith("[") and raw.endswith("]"):
        raw = raw[1:-1]
    return [x.strip().strip("'\"") for x in re.split(r"[,\s]+", raw) if x.strip()]


if __name__ == "__main__":
    sys.exit(main())