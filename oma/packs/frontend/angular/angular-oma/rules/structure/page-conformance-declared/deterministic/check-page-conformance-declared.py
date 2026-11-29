#!/usr/bin/env python3
"""GATE for rule: page-conformance-declared (Angular / Akuri-OMA structural norm).

The page is audited the SAME WAY it was declared (declare, don't infer): the gate reads
the `@akuri-page` block and checks the BUILT structure against it.

Declared level → required / forbidden structure (minimums per level):

  view: VL1 → single file: NO sections/, NO integrators/
        VL2 → sections/ with >=1 *.section.ts
        VL3 → integrators/ with >=1 *.integrator.ts (per-size)
        VL4 → sections/ (config/data-driven composition)
  function: FL0 → NO state service
            FL1..FL4 → business/state/<page>.state.service.ts MUST exist

Also: every declared section name resolves to a sections/*.section.ts.

- --action=audit : FAIL on any mismatch between the declaration and the built page.
- --action=create/fix : report the mismatches; FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

BLOCK = re.compile(r"/\*\*(.*?)\*/", re.DOTALL)
MARKER = "@akuri-page"
KEY = re.compile(r"^\s*\*?\s*([a-z]+)\s*:\s*(.+?)\s*$", re.MULTILINE)
SKIP_DIRS = ("node_modules", "dist", "build", ".git")


def parse_declaration(text: str):
    for m in BLOCK.finditer(text):
        if MARKER in m.group(1):
            body = m.group(1)
            decl = {}
            for k, v in KEY.findall(body):
                decl[k.lower()] = v.strip()
            return decl
    return None


def level(value: str, prefix: str):
    m = re.search(rf"{prefix}(\d)", value or "")
    return int(m.group(1)) if m else None


def has_sections(root: Path) -> bool:
    d = root / "sections"
    return d.is_dir() and any(d.glob("*.section.ts"))


def section_stems(root: Path):
    d = root / "sections"
    if not d.is_dir():
        return []
    return [p.name[: -len(".section.ts")] for p in d.glob("*.section.ts")]


def has_integrators(root: Path) -> bool:
    d = root / "integrators"
    return d.is_dir() and any(d.glob("*.integrator.ts"))


def has_state(root: Path) -> bool:
    d = root / "business" / "state"
    return d.is_dir() and any(d.glob("*.state.service.ts"))


def page_dirs(root: Path) -> list[Path]:
    """The page directories to audit: the root itself when it is a page, else every page."""
    if any(root.glob("*.page.ts")):
        return [root]
    if not root.is_dir():
        return []
    return sorted({
        p.parent
        for p in root.rglob("*.page.ts")
        if p.is_file() and not any(s in p.parts for s in SKIP_DIRS)
    })


def audit_page(page_dir: Path) -> list[tuple[Path, str]]:
    pages = [
        p for p in page_dir.glob("*.page.ts")
        if p.is_file() and not any(s in p.parts for s in SKIP_DIRS)
    ]
    if not pages:
        return []
    decl = parse_declaration(pages[0].read_text(encoding="utf-8", errors="ignore"))
    if decl is None:
        return [(page_dir, f"no {MARKER} declaration to audit against")]

    out: list[tuple[Path, str]] = []
    vl = level(decl.get("view", ""), "VL")
    fl = level(decl.get("function", ""), "FL")

    if vl == 1:
        if has_sections(page_dir):
            out.append((page_dir, "VL1 declared (single file) but sections/ exists"))
        if has_integrators(page_dir):
            out.append((page_dir, "VL1 declared (single file) but integrators/ exists"))
    elif vl == 2:
        if not has_sections(page_dir):
            out.append((page_dir, "VL2 declared but sections/ has no *.section.ts"))
    elif vl == 3:
        if not has_integrators(page_dir):
            out.append((page_dir, "VL3 declared but integrators/ has no *.integrator.ts"))
    elif vl == 4:
        if not has_sections(page_dir):
            out.append((page_dir, "VL4 declared but sections/ has no *.section.ts"))

    if fl == 0 and has_state(page_dir):
        out.append((page_dir, "FL0 declared (no logic) but business/state/*.state.service.ts exists"))
    elif fl in (1, 2, 3, 4) and not has_state(page_dir):
        out.append((page_dir, f"FL{fl} declared but business/state/*.state.service.ts is missing"))

    declared = decl.get("sections", "")
    if declared:
        stems = section_stems(page_dir)
        for raw in re.split(r"[,\s]+", declared):
            name = raw.strip()
            if not name or "*" in name:
                continue
            if not any(name in s for s in stems):
                out.append((page_dir, f"declared section '{name}' has no sections/*.section.ts"))
    return out


def offenses(root: Path):
    dirs = page_dirs(root)
    if not dirs:
        return [(root, "no *.page.ts found")]
    out: list[tuple[Path, str]] = []
    for page_dir in dirs:
        out.extend(audit_page(page_dir))
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Audit the page against its own declaration.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    bad = offenses(root)
    if bad:
        for p, why in bad:
            print(f"FAIL: {why}: {p}")
        return 1
    print("PASS: the built page conforms to its declaration")
    return 0


if __name__ == "__main__":
    sys.exit(main())
