#!/usr/bin/env python3
"""GATE for rule: design-quality (Akuri-OMA Design pack).

Deterministic, renderer-agnostic DESIGN-QUALITY detector. Ports the GENERIC
taxonomy of AI-slop + craft rules (inspired by pbakaus/impeccable's detector) into
an Akuri-OMA gate over markup, styles and component source. No LLM, no API key.

Context-aware (v0.2): color/motion/font rules apply ONLY in a CSS context (a <style>
block, a style="…" attribute, or a .css/.scss/.component source) — never to arbitrary
markup text, so unit numbers like "Penthouse #32B" are not colors. Structural rules
(headings, nested-card) apply to markup. Font choice is also read from webfont <link>s.

Optional passthrough to the Impeccable engine when available (`IMPECCABLE_CLI` env or
`--impeccable-cli`): the pack CONSUMES it, never vendors it.

Usage:
  check-design-quality.py --action audit|create|fix --path <file|dir>
    [--json] [--no-config] [--ignore-rules r1,r2] [--ignore-values v1,v2]
    [--impeccable-cli <path>]
Exit: 0 PASS (no findings); 1 FAIL (findings); 2 invalid entry.
"""
import argparse
import json
import os
import re
import subprocess
import sys
from pathlib import Path

SKIP_DIRS = ("node_modules", "dist", "build", ".git", ".angular", "docs")
CSS_SUFFIX = (".css", ".scss", ".sass", ".less", ".ts", ".tsx", ".jsx", ".vue", ".svelte")
HTML_SUFFIX = (".html", ".htm")
SCAN_EXT = CSS_SUFFIX + HTML_SUFFIX

DEFAULT_CONFIG = {"ignoreRules": [], "ignoreValues": ["#FFFFFF", "#000000", "transparent", "currentColor", "inherit"],
    "colorSourceFiles": ["colors.css"]}

OVERUSED_FONTS = {"inter", "arial", "roboto", "helvetica neue", "helvetica", "system-ui",
                  "-apple-system", "poppins", "outfit", "lato", "open sans"}
CARD_TOKENS = {"card", "tile", "panel", "ds-card"}
PURPLE = ("purple", "violet", "indigo", "#7c3aed", "#8b5cf6", "#a855f7", "#6d28d9", "#9333ea")
PURE_BLACK = ("#000", "#000000", "black", "oklch(0%")
PURE_GRAY = ("#808080", "#888888", "#888", "#999999", "#999", "gray", "grey")

HEX = re.compile(r"#[0-9a-fA-F]{3,8}\b")
RGBHSL = re.compile(r"\b(rgba?|hsla?)\(")
FONTFAMILY = re.compile(r"font-family\s*:\s*([^;}\n]+)", re.I)
FONT_LINK = re.compile(r"fonts\.googleapis\.com[^\"'<>]*[?&]family=([^\"'&<>]+)", re.I)
GRADIENT = re.compile(r"linear-gradient\(([^)]*)\)", re.I)
BOUNCE_KW = re.compile(r"\b(bounce|elastic)\b", re.I)
CUBIC = re.compile(r"cubic-bezier\(([^)]*)\)", re.I)
GLOW = re.compile(r"box-shadow\s*:\s*([^;}\n]+)", re.I)
TAILWIND_PALETTE = re.compile(r"\b(?:bg|text|border|ring|divide|from|via|to|fill|stroke|placeholder|outline|decoration|accent|caret|shadow)-(?:slate|zinc|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-[0-9]{2,3}\b", re.I)
HEADING = re.compile(r"<h([1-6])\b", re.I)
STYLE_OPEN = re.compile(r"<style\b", re.I)
STYLE_CLOSE = re.compile(r"</style\s*>", re.I)
STYLE_ATTR = re.compile(r'style\s*=\s*"([^"]*)"', re.I)
ELEMENT = re.compile(r"<(\w+)([^>]*)>", re.I)
CLASS_ATTR = re.compile(r'class\s*=\s*"([^"]*)"', re.I)


def walk(root: Path):
    if root.is_file():
        return [root]
    out = []
    for p in sorted(root.rglob("*")):
        if p.is_file() and not any(part in SKIP_DIRS for part in p.parts) and p.suffix.lower() in SCAN_EXT:
            out.append(p)
    return out


TAG = re.compile(r"<(/?)([a-zA-Z][a-zA-Z0-9]*)([^>]*?)(/?)>")
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}


def nested_card(text: str) -> bool:
    """True iff a card/tile/panel element is nested inside another (real containment)."""
    stack = []  # (tag, is_card)
    for m in TAG.finditer(text):
        closing, tag, attrs, selfclose = m.group(1), m.group(2).lower(), m.group(3), m.group(4)
        if closing:
            for k in range(len(stack) - 1, -1, -1):
                if stack[k][0] == tag:
                    del stack[k:]
                    break
            continue
        if tag in VOID or selfclose:
            continue
        cm = CLASS_ATTR.search(attrs)
        is_card = bool(cm) and any(t.lower() in CARD_TOKENS for t in cm.group(1).split())
        if is_card and any(c for (_t, c) in stack):
            return True
        stack.append((tag, is_card))
    return False


def findings_for(path: Path, cfg: dict):
    text = path.read_text(encoding="utf-8", errors="ignore")
    ignore_rules = set(cfg.get("ignoreRules", []))
    ignore_values = [v.lower() for v in cfg.get("ignoreValues", [])]
    suffix = path.suffix.lower()
    is_css_file = suffix in CSS_SUFFIX
    is_html = suffix in HTML_SUFFIX
    is_color_source = path.name in cfg.get("colorSourceFiles", ["colors.css"])
    out = []

    def add(rule, i, msg):
        if rule not in ignore_rules:
            out.append((rule, (i or 0) + 1, msg))

    in_style = False
    for idx, line in enumerate(text.splitlines()):
        css_here = is_css_file or in_style or bool(STYLE_ATTR.search(line))
        if css_here and not is_color_source:
            m = FONTFAMILY.search(line)
            if m:
                first = re.split(r"[,\"']", m.group(1).strip())[0].strip().lower()
                if first in OVERUSED_FONTS:
                    add("overused-font", idx, f"overused/blanket font-family '{first}'")
            for h in HEX.findall(line):
                if h.lower() in ignore_values:
                    continue
                add("raw-hex-color", idx, f"raw hex color {h}")
                if h.lower() in PURE_BLACK:
                    add("pure-black", idx, f"pure black {h}")
                if h.lower() in PURE_GRAY:
                    add("pure-gray", idx, f"pure gray {h}")
            low = line.lower()
            if RGBHSL.search(line) and not any(v in low for v in ("var(", "--ds-", "--ks-", "--oma-")):
                add("rgb-hsl-color", idx, "raw rgb()/hsl() color outside a token")
            for g in GRADIENT.findall(line):
                gl = g.lower()
                if any(p in gl for p in PURPLE) or re.search(r"oklch\([^)]*\b(2[7-9]\d|3[0-2]\d)\b", gl):
                    add("purple-gradient", idx, "purple/violet gradient")
            if BOUNCE_KW.search(line):
                add("bounce-easing", idx, "bounce/elastic easing (dated)")
            for cb in CUBIC.findall(line):
                nums = [float(x) for x in re.findall(r"-?\d+(?:\.\d+)?", cb)]
                if any(abs(n) > 1 for n in nums):
                    add("bounce-easing", idx, "cubic-bezier overshoot (>1)")
            m = GLOW.search(line)
            if m:
                for c in HEX.findall(m.group(1)) + re.findall(r"(?:rgba?|hsla?|oklch)\([^)]*\)", m.group(1)):
                    cl = c.lower()
                    if cl in ignore_values or cl in PURE_BLACK or cl in PURE_GRAY:
                        continue
                    add("colored-glow", idx, f"colored glow shadow ({c})")
                    break
        mp = TAILWIND_PALETTE.search(line)
        if mp:
            add("tailwind-palette", idx, f"raw Tailwind palette utility '{mp.group(0)}'")
        if is_html:
            fl = FONT_LINK.search(line)
            if fl and any(f.split(":")[0].strip().lower() in OVERUSED_FONTS for f in fl.group(1).split("|")):
                add("overused-font", idx, "overused font loaded via webfont <link>")
        if STYLE_OPEN.search(line):
            in_style = True
        if STYLE_CLOSE.search(line):
            in_style = False

    if is_html:
        seq = [int(h) for h in HEADING.findall(text)]
        prev = None
        for n in seq:
            if prev is not None and n - prev > 1:
                add("skipped-heading", 0, f"heading level jumps h{prev} -> h{n}")
                break
            prev = n
        if nested_card(text):
            add("nested-card", 0, "card/tile/panel element nested inside another")
    return out


def run_impeccable(cli: str, root: Path):
    node = os.environ.get("AKURI_OMA_NODE", "node")
    try:
        r = subprocess.run([node, cli, "detect", "--json", str(root)], capture_output=True, text=True, timeout=120)
    except Exception as ex:  # noqa: BLE001
        return [("impeccable", 0, f"passthrough unavailable: {ex}")]
    if r.returncode == 0:
        return []
    try:
        data = json.loads(r.stdout or "{}")
    except Exception:  # noqa: BLE001
        return [("impeccable", 0, "findings (engine)")]
    rows = data.get("findings") or data.get("diagnostics") or []
    return [("impeccable", 0, str(x.get("rule", x.get("id", "finding")))) for x in rows][:1]


def main() -> int:
    ap = argparse.ArgumentParser(description="Deterministic design-quality detector.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", required=True)
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--no-config", action="store_true")
    ap.add_argument("--ignore-rules", default="")
    ap.add_argument("--ignore-values", default="")
    ap.add_argument("--impeccable-cli", default="")
    args = ap.parse_args()
    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 2

    cfg = dict(DEFAULT_CONFIG)
    cfg["ignoreRules"] = [r for r in args.ignore_rules.split(",") if r]
    if args.ignore_values:
        cfg["ignoreValues"] = cfg["ignoreValues"] + [v.lower() for v in args.ignore_values.split(",") if v]

    targets = walk(root)
    report = []
    for t in targets:
        for (rule, line, msg) in findings_for(t, cfg):
            report.append({"file": str(t), "rule": rule, "line": line, "message": msg})

    cli = args.impeccable_cli or os.environ.get("IMPECCABLE_CLI", "")
    if cli and os.path.exists(cli):
        for (rule, line, msg) in run_impeccable(cli, root):
            report.append({"file": str(root), "rule": rule, "line": line, "message": msg})

    if args.json:
        print(json.dumps({"path": str(root), "findings": report, "total": len(report)}, indent=2))
    elif not report:
        print(f"PASS: design-quality — no findings across {len(targets)} file(s)")
    else:
        for r in report:
            print(f"FAIL: [{r['rule']}] {r['file']}:{r['line']} — {r['message']}")
    return 0 if not report else 1


if __name__ == "__main__":
    sys.exit(main())
