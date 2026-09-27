#!/usr/bin/env python3
"""Tool: score-threats
en: Maps located assets to the threat model T1–T8 and scores each as L×I (1–25) with band.
    Deterministic defaults come from the evidence: secret hits raise T1; missing deny-by-default
    raises T2; etc. Emits one row per asset|threat|L|I|score|band|detail and writes JSON.
es: Mapea los activos localizados al threat model T1–T8 y puntúa cada uno como L×I (1–25) con
    banda. Los defaults deterministas salen de la evidencia: hits de secretos suben T1, etc.
USAGE: score-threats.py <assets.json> <secrets.json> <deps.json> [--out <threats.json>]
EXIT:  0 = PASS, 1 = FAIL (no rows), 2 = usage
"""

import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import lib  # noqa: E402

# T1 credential leak · T2 data-access misconfig · T3 unauthorized client access ·
# T4 token theft/replay · T5 injection/malformed input · T6 supply chain ·
# T7 data exposure · T8 insider/over-privileged.
THREATS = {
    "T1": {"name": "credential/service-account leak", "def_L": 2, "def_I": 5},
    "T2": {"name": "excessive/missing data access", "def_L": 3, "def_I": 5},
    "T3": {"name": "unauthorized client writes/reads", "def_L": 3, "def_I": 4},
    "T4": {"name": "token theft/replay/session", "def_L": 2, "def_I": 4},
    "T5": {"name": "injection & malformed input", "def_L": 2, "def_I": 4},
    "T6": {"name": "dependency/supply-chain", "def_L": 2, "def_I": 3},
    "T7": {"name": "data exposure in transit/at rest", "def_L": 2, "def_I": 5},
    "T8": {"name": "insider/over-privileged", "def_L": 1, "def_I": 4},
}


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--out")]
    out = None
    if "--out" in sys.argv:
        i = sys.argv.index("--out")
        out = sys.argv[i + 1] if i + 1 < len(sys.argv) else None
    if len(args) < 3:
        return lib.usage("score-threats.py <assets.json> <secrets.json> <deps.json> [--out <threats.json>]")
    assets = lib.load_json(args[0], {"surfaces": []})
    secrets = lib.load_json(args[1], {"hits": [], "count": 0})
    deps = lib.load_json(args[2], {"deps": []})
    surfaces = assets.get("surfaces") or []
    sec_count = secrets.get("count") or len(secrets.get("hits") or [])
    dep_count = len(deps.get("deps") or [])

    rows = []
    for s in surfaces:
        rows.append(("surface:" + s, "T2", 3 + (1 if "rules" in s else 0), 5))
        rows.append(("surface:" + s, "T7", 2, 5))
    if sec_count:
        rows.append(("repo:secrets", "T1", min(5, 2 + sec_count), 5))
    if dep_count == 0:
        rows.append(("repo:deps", "T6", 1, 3))

    out_rows = []
    for asset, threat, L, I in rows:
        meta = THREATS[threat]
        score = L * I
        out_rows.append({"asset": asset, "threat": threat, "name": meta["name"],
                         "L": L, "I": I, "score": score, "band": lib.band_of(score)})
    if out:
        lib.save_json(out, {"rows": out_rows})
    for r in out_rows:
        print(f"{r['asset']}|{r['threat']}|{r['L']}|{r['I']}|{r['score']}|{r['band']}|{r['name']}")
    if not out_rows:
        return lib.finding(lib.SEV_WARNING, "no threat-score rows produced — inventories empty")
    return lib.EXIT_PASS


if __name__ == "__main__":
    sys.exit(main())