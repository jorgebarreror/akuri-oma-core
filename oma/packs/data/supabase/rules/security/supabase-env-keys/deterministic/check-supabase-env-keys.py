#!/usr/bin/env python3
"""GATE for rule: supabase-env-keys (Supabase).

The `service_role` key bypasses Row Level Security; it must come from the environment
and must never be hardcoded in source or config. A JWT whose payload role is
`service_role`, a non-environment `SUPABASE_SERVICE_ROLE_KEY=<value>` assignment, or a
hardcoded service-role key literal all leak the credential. `.env.example` is a
placeholder file and is skipped.

- --action=audit : FAIL listing every file with a hardcoded service-role JWT/literal
  or `SUPABASE_SERVICE_ROLE_KEY=<value>`.
- --action=create/fix : report the offenders; FAIL if any remain.
- No offender: PASS.
"""

import argparse
import base64
import json
import re
import sys
from pathlib import Path

JWT = re.compile(r"eyJ[A-Za-z0-9_-]{5,}\.[A-Za-z0-9_-]{5,}\.[A-Za-z0-9_-]+")
ENV_ASSIGN = re.compile(r"SUPABASE_SERVICE_ROLE_KEY\s*[=:]\s*[\"']?([^\s\"'#]+)")
SERVICE_LITERAL = re.compile(
    r"service[_-]?role[_-]?key\s*[=:]\s*[\"']([A-Za-z0-9._-]{20,})[\"']",
    re.IGNORECASE,
)
PLACEHOLDERS = ("${", "$(", "env(", "process.env", "os.environ", "<", "your", "changeme", "xxxx", "placeholder", "example")

SKIP_DIRS = ("node_modules", "dist", ".git", ".next", ".cache", "coverage", "build", "target", ".venv", "venv")
SCAN_SUFFIX = (
    ".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".py", ".rb", ".go", ".java", ".php",
    ".sh", ".bash", ".zsh", ".yml", ".yaml", ".json", ".toml", ".ini", ".conf",
    ".env", ".properties", ".xml", ".tf", ".rs", ".cs", ".kt", ".swift",
)
SCAN_NAMES = ("Dockerfile", "dockerfile", "Makefile", "compose.yml", "compose.yaml")


def is_scannable(p: Path) -> bool:
    if p.name in SCAN_NAMES or p.name.startswith("Dockerfile"):
        return True
    if p.name.startswith(".env"):
        return True
    return p.suffix in SCAN_SUFFIX


def is_example(p: Path) -> bool:
    return p.name.endswith(".env.example")


def jwt_is_service_role(text: str) -> bool:
    for token in JWT.findall(text):
        try:
            payload = token.split(".")[1]
            payload += "=" * (-len(payload) % 4)
            data = json.loads(base64.urlsafe_b64decode(payload))
        except (ValueError, json.JSONDecodeError):
            continue
        if isinstance(data, dict) and data.get("role") == "service_role":
            return True
    return False


def offenders(root: Path):
    out = []
    for p in root.rglob("*"):
        if any(s in p.parts for s in SKIP_DIRS):
            continue
        if not p.is_file() or not is_scannable(p) or is_example(p):
            continue
        try:
            text = p.read_text(encoding="utf-8", errors="ignore")
        except OSError:
            continue
        if jwt_is_service_role(text):
            out.append((p, "hardcoded service_role JWT"))
            continue
        m = ENV_ASSIGN.search(text)
        if m and not any(m.group(1).startswith(ph) for ph in PLACEHOLDERS):
            out.append((p, "SUPABASE_SERVICE_ROLE_KEY=<value>"))
            continue
        if SERVICE_LITERAL.search(text):
            out.append((p, "hardcoded service-role key literal"))
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="no hardcoded Supabase service_role key")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    bad = offenders(root)
    if bad:
        for p, why in bad:
            print(f"FAIL: {why} in {p}")
        print(f"FAIL: {len(bad)} file(s) hardcode the Supabase service_role key")
        return 1
    print("PASS: no hardcoded Supabase service_role key found")
    return 0


if __name__ == "__main__":
    sys.exit(main())
