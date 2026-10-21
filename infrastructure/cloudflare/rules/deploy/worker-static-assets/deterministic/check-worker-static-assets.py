#!/usr/bin/env python3
"""GATE for rule: worker-static-assets (Cloudflare).

A frontend is deployed as a Worker with static assets. The wrangler config
(`wrangler.toml` / `wrangler.jsonc`) must declare `assets.directory`.

- --action=audit : FAIL if no wrangler config declares assets.directory.
- --action=create/fix : report the offenders; FAIL if none resolved.
"""

import argparse
import json
import re
import sys
from pathlib import Path

TOML_DIR = re.compile(r"^\s*directory\s*=\s*[\"']([^\"']+)[\"']", re.MULTILINE)
SKIP_DIRS = ("node_modules", "dist", ".git", ".wrangler")


def wrangler_configs(root: Path):
    return [
        p
        for p in root.rglob("wrangler.*")
        if p.name in ("wrangler.toml", "wrangler.jsonc", "wrangler.json")
        and not any(s in p.parts for s in SKIP_DIRS)
    ]


def has_assets_dir(p: Path) -> bool:
    text = p.read_text(encoding="utf-8", errors="ignore")
    if p.suffix in (".jsonc", ".json"):
        text_clean = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
        try:
            data = json.loads(text_clean)
        except Exception:
            data = {}
        assets = data.get("assets") or {}
        return bool(assets.get("directory"))
    if "assets" in text and TOML_DIR.search(text):
        return True
    return "assets" in text and "directory" in text


def main() -> int:
    ap = argparse.ArgumentParser(description="frontend deploys as Worker with static assets")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    cfgs = wrangler_configs(root)
    if not cfgs:
        print(f"FAIL: no wrangler config found under {args.path}")
        return 1
    bad = [p for p in cfgs if not has_assets_dir(p)]
    if bad:
        for p in bad:
            print(f"FAIL: {p} does not declare assets.directory")
        return 1
    print(f"PASS: {len(cfgs)} wrangler config(s) declare assets.directory")
    return 0


if __name__ == "__main__":
    sys.exit(main())
