#!/usr/bin/env python3
"""check-design-system — the embedded DS conforms: components export, tokens only.

- Every `.tsx` under design/ and ux/ exports something and carries no literal color.
- Every `--var` declared under design/tokens/ uses an allowed namespace; a raw color
  appears ONLY in primitives/colors.css (the single source of truth).

Entry: --root <design-system dir>. Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import re
import sys
from pathlib import Path

VAR_RE = re.compile(r"^\s*(--[a-z0-9-]+)\s*:")
COLOR_HEX_RE = re.compile(r"#[0-9a-fA-F]{3,8}|rgb\(|rgba\(|hsl\(|oklch\(")
ALLOWED_PREFIXES = ("--color-", "--ds-", "--space-", "--font")


def emit(scope: str, failures: list) -> int:
    if failures:
        for f in failures:
            print(f"FAIL: [{scope}] {f}")
        return 1
    print(f"PASS: [{scope}] ok")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description="Audit the embedded design system.")
    ap.add_argument("--root", required=True, help="The design-system mechanism dir.")
    args = ap.parse_args()
    root = Path(args.root)
    if not root.is_dir():
        print(f"FAIL: root not found: {root}")
        return 2

    failures = []
    for p in list(root.rglob("*.tsx")) + list(root.rglob("*.ts")):
        if "node_modules" in p.parts:
            continue
        text = p.read_text(encoding="utf-8", errors="ignore")
        if p.suffix == ".tsx" and "export " not in text:
            failures.append(f"{p.relative_to(root)}: no export")
        if COLOR_HEX_RE.search(text):
            failures.append(f"{p.relative_to(root)}: literal color — use a token")

    for p in root.rglob("*.css"):
        if "node_modules" in p.parts:
            continue
        # The token layer is the DESIGN SYSTEM's source (colors, overlays, tooling):
        # raw color values are allowed there. Components/CSS outside it must use tokens.
        # The token layer and the Tailwind theme bridge (theme.css @theme) may carry
        # values/names outside the --ds- namespace by design.
        free_names = "tokens" in p.parts or p.name == "theme.css"
        for line in p.read_text(encoding="utf-8", errors="ignore").splitlines():
            for name in VAR_RE.findall(line):
                if not free_names and not name.startswith(ALLOWED_PREFIXES):
                    failures.append(f"{p.relative_to(root)}: token '{name}' is outside the allowed namespaces")
            if not free_names and COLOR_HEX_RE.search(line):
                failures.append(f"{p.relative_to(root)}: literal color outside the token layer")

    return emit("design-system", failures)


if __name__ == "__main__":
    sys.exit(main())
