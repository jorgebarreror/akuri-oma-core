# gate.py — shared helpers for the next-akuri-oma-page deterministic gates.
#
# Output contract: one PASS:/FAIL: line per finding; exit 0 when there is no FAIL.
import json
from pathlib import Path

SOURCE_SUFFIXES = (".tsx", ".jsx", ".ts", ".js", ".css", ".scss", ".module.css")


def contract(here: Path) -> dict:
    """The design contract lives at <mechanism>/tools/ds.contract.json."""
    return json.loads((here.parent / "ds.contract.json").read_text(encoding="utf-8"))


def sources(root: Path, suffixes=SOURCE_SUFFIXES):
    return [
        p
        for p in root.rglob("*")
        if p.suffix in suffixes
        and "node_modules" not in p.parts
        and not (p.name.endswith(".spec.ts") or p.name.endswith(".spec.tsx")
                 or p.name.endswith(".test.ts") or p.name.endswith(".test.tsx"))
    ]


def read_all(root: Path, suffixes=SOURCE_SUFFIXES) -> dict:
    out = {}
    for p in sources(root, suffixes):
        out[p] = p.read_text(encoding="utf-8", errors="ignore")
    return out


def emit(scope: str, failures: list) -> int:
    if failures:
        for f in failures:
            print(f"FAIL: [{scope}] {f}")
        return 1
    print(f"PASS: [{scope}] ok")
    return 0
