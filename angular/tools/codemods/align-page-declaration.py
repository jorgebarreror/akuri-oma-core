#!/usr/bin/env python3
"""align-page-declaration.py — codemod: add the `@akuri-page` block to a page from its
pageMetadata + its files (integrators/sections/business), without touching behaviour."""
import pathlib
import re
import sys

MODULE = pathlib.Path(sys.argv[1])
MARKER = "@akuri-page"


def pick(text: str, key: str) -> str | None:
    m = re.search(rf"\b{key}:\s*'([^']+)'", text)
    return m.group(1) if m else None


for page in sorted(MODULE.rglob("*.page.ts")):
    text = page.read_text()
    if MARKER in text:
        continue
    if not re.search(r"pageMetadata\s*\.\s*set\s*\(", text):
        print("skip (no pageMetadata):", page.name)
        continue

    name = pick(text, "page") or page.parent.name
    route = pick(text, "route") or "-"
    layout = pick(text, "layout")

    base = page.parent
    stems = [p.name[: -len(".section.ts")] for p in sorted((base / "sections").glob("*.section.ts"))] if (base / "sections").is_dir() else []
    integrators = list((base / "integrators").glob("*.integrator.ts")) if (base / "integrators").is_dir() else []
    state = list((base / "business" / "state").glob("*.state.service.ts")) if (base / "business" / "state").is_dir() else []

    vl = 3 if integrators else (2 if stems else 1)
    fl = 3 if state else 1
    vl_label = {1: "VL1 — single file", 2: "VL2 — orchestrator composes sections", 3: "VL3 — integrators (per-size)"}[vl]
    fl_label = {1: "FL1 — read (through business/data)", 3: "FL3 — backend actions"}[fl]

    lines = [
        "/**",
        f" * {MARKER}",
        f" * page:      {name}",
        f" * route:     {route}",
    ]
    if layout:
        lines.append(f" * layout:    {layout}")
    lines += [
        f" * view:      {vl_label}",
        f" * function:  {fl_label}",
        f" * spine:     page → area(body) → section*",
    ]
    if stems:
        lines.append(f" * sections:  {', '.join(stems)}")
    lines += [
        " * logic:     business (contract · state · data · models)",
        " * lifecycle: OPEN primary load",
        " */",
    ]
    block = "\n".join(lines) + "\n"

    text = text.replace("@Component({", block + "@Component({", 1)
    page.write_text(text)
    print(f"declared {page.relative_to(MODULE)}  (VL{vl}/FL{fl}, {len(stems)} sections, {len(integrators)} integrators)")
