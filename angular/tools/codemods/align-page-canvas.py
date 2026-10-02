#!/usr/bin/env python3
"""align-page-canvas.py — codemod: ensure each page's integrator root is the `<ds-container kind="page">`
canvas, and strip literal COLOR FALLBACKS from `var(--ds-…, #hex|rgba())`. Iterates the var fallbacks."""
import pathlib
import re
import sys

MODULE = pathlib.Path(sys.argv[1])
NEST = re.compile(r"(var\([^()]*?),\s*(?:#[0-9a-fA-F]{3,8}|rgba?\([^()]*\)|hsl[ap]?\([^()]*\))\s*\)")


def strip_fallbacks(text: str) -> str:
    for _ in range(6):
        n = NEST.sub(r"\1)", text)
        if n == text:
            break
        text = n
    return text


canvas = 0
tokens = 0
for f in sorted(MODULE.rglob("*.integrator.ts")):
    t = f.read_text()
    t2 = strip_fallbacks(t)
    if t2 != t:
        tokens += 1
    t = t2
    if 'kind="page"' not in t and "template: `" in t:
        a = t.index("template: `") + len("template: `")
        b = t.index("`,", a)
        body = t[a:b]
        m = re.search(r"<div\b[^>]*class=\"flex flex-col h-full\"[^>]*>", body)
        if m:
            new_body = body[: m.start()] + '<ds-container class="flex flex-col h-full" kind="page">' + body[m.end() :]
            i = new_body.rfind("</div>")
            new_body = new_body[:i] + "</ds-container>" + new_body[i + len("</div>") :]
            t = t[:a] + new_body + t[b:]
            if "DsContainerComponent" not in t.split("template:")[0]:
                depth = len(f.relative_to(MODULE).parts) + 3
                path = "../" * depth + "shared/design/components/layout"
                m = re.search(r"^import \{[^}]*\} from '@angular/core';", t, re.M)
                if m:
                    t = t[: m.end()] + f"\nimport {{ DsContainerComponent }} from '{path}';" + t[m.end():]
                head, sep, tail = t.partition("template:")
                head = re.sub(r"(imports:\s*\[)", r"\1\n    DsContainerComponent,", head, count=1)
                t = head + sep + tail
            canvas += 1
    if t != f.read_text():
        f.write_text(t)

# VL1 pages with an inline single-quoted template and no canvas
for f in sorted(MODULE.rglob("*.page.ts")):
    t = f.read_text()
    if 'kind="page"' in t:
        continue
    if any('kind="page"' in i.read_text() for i in f.parent.rglob("*.integrator.ts")):
        continue
    m = re.search(r"template:\s*'(.*)',\s*\n", t, re.S)
    if m is None:
        m = re.search(r"(template:\s*`)([\s\S]*?)(`,\s*\n)", t)
        if m is None:
            continue
        body = m.group(2)
        t = t[: m.start(2)] + '<ds-container kind="page">\n' + body.rstrip() + "\n</ds-container>\n" + t[m.end(2) :]
    else:
        t = t[: m.start(1)] + '<ds-container kind="page">' + m.group(1) + "</ds-container>" + t[m.end(1) :]
    if "DsContainerComponent" not in t:
        m = re.search(r"^import \{[^}]*\} from '@angular/core';", t, re.M)
        if m:
            t = t[: m.end()] + "\nimport { DsContainerComponent } from '@shared/design';" + t[m.end():]
        head, sep, tail = t.partition("template:")
        if re.search(r"imports:\s*\[", head):
            head = re.sub(r"(imports:\s*\[)", r"\1\n    DsContainerComponent,", head, count=1)
        else:
            head = re.sub(r"(standalone:\s*true,)", r"\1 imports: [DsContainerComponent],", head, count=1)
        t = head + sep + tail
    f.write_text(t)
    canvas += 1
print(f"canvas: {canvas} · fallbacks: {tokens}")
