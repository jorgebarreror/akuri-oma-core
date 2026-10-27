#!/usr/bin/env python3
"""GATE for rule: no-direct-browser-apis (Angular / Akuri-OMA).

DUrable/browser APIs must be used ONLY through their PORTS: `localStorage`/`sessionStorage` via
`core/storage/storage.service.ts` (and the working-memory's sessionStorage), and
`navigator.onLine` via `core/services/network-state.service.ts`. Direct use anywhere else breaks
the Capacitor/PWA story (see 08-offline-and-pwa) and the single-source invariants.

- --action=audit : FAIL on any direct use outside the allowed ports.
- --action=create/fix : report the offenders (a human routes them through the port).

Usage: python3 check-no-direct-browser-apis.py --path <instance root | src/app>
"""

import argparse
import re
import sys
from pathlib import Path

SKIP_DIRS = ("node_modules", "dist", "build", ".git")
# Vendored layers (third-party code we do not own).
VENDOR = ("design", "ux", "core")  # under shared/
ALLOW = {
    "core/storage/storage.service.ts",
    "core/services/network-state.service.ts",
    "core/services/working-memory.service.ts",
}
PATTERNS = [
    ("localStorage", re.compile(r"\blocalStorage\b")),
    ("sessionStorage", re.compile(r"\bsessionStorage\b")),
    ("navigator.onLine", re.compile(r"\bnavigator\s*\.\s*onLine\b")),
]


def app_root(path: Path) -> Path:
    if (path / "core").is_dir() and (path / "shared").is_dir():
        return path
    if (path / "src" / "app").is_dir():
        return path / "src" / "app"
    return path


def strip_comments(text: str) -> str:
    """Ignore documentation: the rule is about CODE using the APIs, not about mentioning them."""
    text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
    text = re.sub(r"(?m)//.*$", "", text)
    return text


def is_vendored(rel: str) -> bool:
    return rel.startswith("shared/") and any(rel.startswith(f"shared/{v}/") for v in VENDOR)


def offenses(app: Path) -> list[str]:
    out: list[str] = []
    for p in app.rglob("*.ts"):
        if not p.is_file() or any(s in p.parts for s in SKIP_DIRS):
            continue
        if p.name.endswith((".spec.ts", ".d.ts")):
            continue
        rel = p.relative_to(app).as_posix()
        if rel in ALLOW or is_vendored(rel):
            continue
        text = strip_comments(p.read_text(encoding="utf-8", errors="ignore"))
        for label, rx in PATTERNS:
            if rx.search(text):
                out.append(f"{rel}: uses {label} directly — route it through the port")
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Browser APIs only through their ports.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    problems = offenses(app_root(root))
    if problems:
        for p in problems:
            print(f"FAIL: {p}")
        return 1
    print("PASS: browser APIs are used only through their ports")
    return 0


if __name__ == "__main__":
    sys.exit(main())
