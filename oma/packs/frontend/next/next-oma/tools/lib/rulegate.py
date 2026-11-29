# rulegate.py — shared helpers for the akuri-oma-next rule gates.
#
# Output contract: one PASS:/FAIL: line per finding; exit 0 when there is no FAIL.
from pathlib import Path

SOURCE_SUFFIXES = (".tsx", ".jsx", ".ts", ".js", ".css", ".scss", ".module.css")


def files(root: Path, suffixes=SOURCE_SUFFIXES):
    return [
        p
        for p in root.rglob("*")
        if p.suffix in suffixes and "node_modules" not in p.parts
    ]


def read_all(root: Path, suffixes=SOURCE_SUFFIXES):
    out = {}
    for p in files(root, suffixes):
        out[p] = p.read_text(encoding="utf-8", errors="ignore")
    return out


def emit(scope: str, failures: list) -> int:
    if failures:
        for f in failures:
            print(f"FAIL: [{scope}] {f}")
        return 1
    print(f"PASS: [{scope}] ok")
    return 0
