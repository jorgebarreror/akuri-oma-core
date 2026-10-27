#!/usr/bin/env python3
"""DETERMINISTIC TOOL: doc-plan (construction panorama).

Builds the construction panorama from a transversal document: what must be built,
layer by layer, so the same document heads construction. Emits the section coverage,
the referenced routes/models/sketch/mechanism and a per-layer checklist.

Bilingual: the transversal may use the English section set or the Spanish set; both
map to the same layer plan.

Usage:
    python3 tools/plan-transversal.py --path <transversal.md> [--json]

Exit:
    0 -> panorama emitted ; 1 -> document missing/invalid
"""

import argparse
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from doc_lib import parse_frontmatter, read_file, section_positions  # noqa: E402

# (layer, plan, accepted section ids in order)
LAYER_PLAN = [
    ("descripcion", "acceptance: user story, use case and UX/UI experience agreed",
     ("01-DESCRIPCION", "01-DESCRIPTION")),
    ("reglas", "rules encoded (backend validators + frontend guards), ids traced",
     ("02-REGLAS", "02-RULES")),
    ("persistencia", "models/entities + fields + constraints + migration",
     ("03-PERSISTENCIA", "03-PERSISTENCE")),
    ("backend", "module + use-cases + endpoints + permissions",
     ("04-BACKEND",)),
    ("frontend-logica", "state/logic + guards + data flow",
     ("05-FRONTEND-LOGICA", "05-FRONTEND-LOGIC")),
    ("frontend-visual", "ADL sketch -> Design Plan -> components/layout",
     ("06-FRONTEND-VISUAL",)),
    ("experiencias-visuales", "flows + states + responsive/UX",
     ("07-EXPERIENCIAS-VISUALES", "07-VISUAL-EXPERIENCES")),
    ("trazabilidad", "traceability test: every element maps to this transversal",
     ("08-TRAZABILIDAD", "08-TRACEABILITY")),
]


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
    for layer, plan, sids in LAYER_PLAN:
        sid = next((s for s in sids if s in positions), sids[0])
        present = sid in positions
        items.append({
            "section": sid, "layer": layer, "present": present,
            "plan": plan if present else "MISSING — build this section first",
        })

    # references pulled from the doc
    refs = {}
    rules = positions.get("02-REGLAS") or positions.get("02-RULES") or ""
    m = re.search(r"mechanism:\s*\**\s*(.+)", rules)
    refs["mechanism"] = m.group(1).strip() if m else None
    visual = positions.get("06-FRONTEND-VISUAL", "")
    m = re.search(r"sketch:\s*\**\s*(.+)", visual)
    refs["sketch"] = m.group(1).strip() if m else None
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


def fm_list(fm: dict, key: str):
    raw = fm.get(key, "")
    if raw.startswith("[") and raw.endswith("]"):
        raw = raw[1:-1]
    return [x.strip().strip("'\"") for x in re.split(r"[,\s]+", raw) if x.strip()]


if __name__ == "__main__":
    sys.exit(main())
