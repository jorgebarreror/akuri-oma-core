#!/usr/bin/env python3
"""build-themes.py — generate app "theme" configs from the design-system catalog.

Source : <--catalog DIR or $AKURI_DESIGN_CATALOG>/<id>/ (no default path)
Output : <boilerplate>/public/assets/themes/{registry.json,<id>.json}

A theme = the branding data the app loads at runtime to switch design systems WITHOUT
structural changes:
  - colors  : the catalog's core roles mapped onto the app's `--ds-color-*` anchors
  - fonts   : a PRIMARY font (`--font-body`) + optional complementary ones
              (`--font-display`, `--font-mono`)
  - mode    : light | dark (from the `--bg` luminance)

Usage: python3 build-themes.py [--catalog DIR] [--out DIR]
"""

import argparse
import colorsys
import json
import math
import os
import pathlib
import re

DEFAULT_CATALOG = os.environ.get("AKURI_DESIGN_CATALOG", "")
DEFAULT_OUT = pathlib.Path(__file__).resolve().parent / "files" / "public" / "assets" / "themes"

# Google-Fonts families we can auto-load (normalized). Extend as needed.
GOOGLE = {
    "inter": "Inter", "montserrat": "Montserrat", "roboto": "Roboto", "poppins": "Poppins",
    "open sans": "Open Sans", "lato": "Lato", "nunito": "Nunito", "manrope": "Manrope",
    "work sans": "Work Sans", "dm sans": "DM Sans", "space grotesk": "Space Grotesk",
    "source code pro": "Source Code Pro", "jetbrains mono": "JetBrains Mono",
    "ibm plex sans": "IBM Plex Sans", "ibm plex mono": "IBM Plex Mono", "fira code": "Fira Code",
    "fira sans": "Fira Sans", "rubik": "Rubik", "karla": "Karla", "figtree": "Figtree",
    "sora": "Sora", "outfit": "Outfit", "plus jakarta sans": "Plus Jakarta Sans",
}


def parse_roles(css: str) -> dict:
    out = {}
    for m in re.finditer(r"(--[a-z0-9-]+)\s*:\s*([^;]+);", css):
        out.setdefault(m.group(1), m.group(2).strip())
    return out


def first_family(stack: str) -> str:
    """First concrete family in a CSS font stack (skips generic keywords)."""
    generics = {"serif", "sans-serif", "monospace", "system-ui", "ui-monospace",
                "ui-sans-serif", "cursive", "fantasy", "-apple-system", "blinkmacsystemfont"}
    for part in re.split(r",", stack):
        name = part.strip().strip('"').strip("'")
        if name and name.lower() not in generics and not name.startswith("var("):
            return name
    return ""


def norm_family(fam: str) -> str:
    return re.sub(r"\s*(variable|var|display|text)\s*$", "", fam, flags=re.I).strip().lower()


def google_url(stack: str) -> str | None:
    fam = norm_family(first_family(stack))
    g = GOOGLE.get(fam)
    if not g:
        return None
    q = g.replace(" ", "+")
    return f"https://fonts.googleapis.com/css2?family={q}:wght@400;500;600;700&display=swap"


def font(stack: str):
    stack = re.sub(r"\s+", " ", stack).strip()
    if "var(" in stack:
        return None
    fam = first_family(stack)
    if not fam:
        return None
    out = {"family": fam, "stack": stack}
    url = google_url(stack)
    if url:
        out["url"] = url
    return out


def hex_to_rgb(v: str):
    v = v.strip()
    m = re.fullmatch(r"#([0-9a-fA-F]{3,8})", v)
    if not m:
        return None
    h = m.group(1)
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    if len(h) < 6:
        return None
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def rgb_to_hex(rgb) -> str:
    return "#" + "".join(f"{max(0, min(255, round(c))):02x}" for c in rgb)


def luminance(v: str):
    rgb = hex_to_rgb(v)
    if not rgb:
        return None
    return (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255


def adjust(v: str, dl: float) -> str:
    rgb = hex_to_rgb(v)
    if not rgb:
        return v
    h, l, s = colorsys.rgb_to_hls(*[c / 255 for c in rgb])
    l = min(1.0, max(0.0, l + dl))
    return rgb_to_hex(tuple(c * 255 for c in colorsys.hls_to_rgb(h, l, s)))


def literal(v: str) -> str | None:
    v = (v or "").strip()
    if not v or v.startswith("var(") or "color-mix(" in v or v.startswith("rgb(") or v.startswith("hsl("):
        return None
    return v


# akuri IS the app's native DS — its catalog values are var(--ds-…) so pin the literals.
AKURI = {
    "--ds-color-brand-primary": "#084c61",
    "--ds-color-brand-accent": "#c9a050",
    "--ds-color-brand-contrast": "#38563c",
    "--ds-color-brand-dark": "#0f2a43",
    "--ds-color-design-neutral": "#6b7280",
}


def build_theme(slug: str, ds_dir: pathlib.Path) -> dict | None:
    dt = ds_dir / "design-tokens.json"
    if not dt.exists():
        return None
    man = {}
    if (ds_dir / "manifest.json").exists():
        man = json.load(open(ds_dir / "manifest.json"))
    roles = {}
    for t in json.load(open(dt)).get("tokens", []):
        roles[t["name"]] = t.get("value", "")
    css_roles = parse_roles((ds_dir / "tokens.css").read_text()) if (ds_dir / "tokens.css").exists() else {}

    if slug == "akuri":
        tokens = dict(AKURI)
        mode = "light"
    else:
        accent = literal(roles.get("--accent", ""))
        hover = literal(roles.get("--accent-hover", ""))
        fg = literal(roles.get("--fg", ""))
        bg = literal(roles.get("--bg", ""))
        muted = literal(roles.get("--muted", ""))
        lum = luminance(bg) if bg else None
        mode = "dark" if (lum is not None and lum < 0.42) else "light"
        tokens = {}
        if accent:
            tokens["--ds-color-brand-primary"] = accent
            tokens["--ds-color-brand-accent"] = hover or adjust(accent, 0.14)
        if fg:
            tokens["--ds-color-brand-contrast"] = fg
        if bg:
            tokens["--ds-color-brand-dark"] = bg if mode == "dark" else (fg or bg)
        if muted:
            tokens["--ds-color-design-neutral"] = muted
        if not tokens:
            return None

    fonts = {}
    for role, key in (("--font-body", "primary"), ("--font-display", "display"), ("--font-mono", "mono")):
        stack = css_roles.get(role)
        if not stack:
            continue
        if key == "display" and stack == css_roles.get("--font-body"):
            continue
        f = font(stack)
        if f:
            fonts[key] = f
    if man.get("fonts"):
        fam = man["fonts"][0].get("family")
        if fam and "primary" not in fonts:
            fonts["primary"] = {"family": fam, "stack": f'"{fam}", system-ui, sans-serif'}

    theme = {"id": slug, "name": man.get("name", slug), "mode": mode}
    if man.get("category"):
        theme["category"] = man["category"]
    if fonts:
        theme["fonts"] = fonts
    theme["tokens"] = tokens
    return theme


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--catalog", default=DEFAULT_CATALOG)
    if not args.catalog:
        ap.error("pass --catalog DIR or set AKURI_DESIGN_CATALOG")
    ap.add_argument("--out", default=str(DEFAULT_OUT))
    args = ap.parse_args()
    cat = pathlib.Path(args.catalog)
    out = pathlib.Path(args.out)
    out.mkdir(parents=True, exist_ok=True)

    themes, skipped = [], []
    for d in sorted(cat.iterdir()):
        if not d.is_dir() or d.name.startswith("_"):
            continue
        t = build_theme(d.name, d)
        if not t:
            skipped.append(d.name)
            continue
        json.dump(t, open(out / f"{d.name}.json", "w"), ensure_ascii=False, indent=2)
        themes.append({"id": t["id"], "name": t["name"], "category": t.get("category", ""), "mode": t["mode"]})

    registry = {"default": "akuri", "themes": themes}
    json.dump(registry, open(out / "registry.json", "w"), ensure_ascii=False, indent=2)
    print(f"themes: {len(themes)} | skipped: {len(skipped)} {skipped[:6]}")
    print(f"out: {out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
