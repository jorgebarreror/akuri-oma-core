#!/usr/bin/env python3
"""Shared helpers for the stress-tests deterministic tools.

Kept stdlib-only so every tool in this folder enforces the same contract:
ENTRY ARGUMENTS in, RESULT out, with a fixed exit code.

Exit contract:
    0 -> PASS
    1 -> FAIL
    2 -> invalid --action value
"""

import argparse
import json
import os
import re
import sys

EXIT_PASS = 0
EXIT_FAIL = 1
EXIT_BAD_ACTION = 2

REQUIRED_FRONTMATTER = ["file", "doc-type", "level", "area", "position", "title", "summary"]

# Declared endpoint keys (A2). MUST match invesnetwork-backend/test/load/config.js (A3).
DECLARED_PUBLIC_ENDPOINTS = [
    "root",
    "version",
    "utilityHealth",
    "loginInit",
    "registerInit",
    "recoveryInit",
    "dbStatus",
    "placesDetailsInvalid",
]
DECLARED_AUTH_ENDPOINTS = ["me", "transversalSummary"]

# Files the A3 suite MUST contain.
REQUIRED_SUITE_FILES = [
    "test/load/config.js",
    "test/load/smoke.js",
    "test/load/load.js",
    "test/load/stress.js",
    "test/load/spike.js",
    "test/load/endpoints.js",
    "test/load/run.sh",
    "test/load/README.md",
]

DEFAULT_A3_ROOT = (
    "/mnt/PROJECTS/AVATAR/INVESNETWORK/03-REPOS/invesnetwork-monorepo/invesnetwork-backend"
)

MANIFEST_NAME = "manifest.json"


def add_common_args(parser: argparse.ArgumentParser) -> None:
    parser.add_argument(
        "--action",
        choices=["create", "audit", "fix"],
        default="audit",
        help="create | audit | fix (default: audit)",
    )
    parser.add_argument(
        "--path",
        default=".",
        help="Path to the stress-tests instruction set (default: cwd).",
    )
    parser.add_argument(
        "--a3-root",
        default=os.environ.get("INVESNETWORK_BACKEND", DEFAULT_A3_ROOT),
        help="Path to the A3 backend (default: invesnetwork-backend, or $INVESNETWORK_BACKEND).",
    )


def parse_frontmatter(path: str):
    """Return (frontmatter dict, error string|None)."""
    try:
        with open(path, "r", encoding="utf-8") as handle:
            content = handle.read()
    except FileNotFoundError:
        return None, f"document not found: {path}"
    if not content.startswith("---\n"):
        return None, f"{path} does not start with FRONTMATTER (---)"
    end = content.find("\n---", 4)
    if end == -1:
        return None, f"{path} FRONTMATTER is not closed (---)"
    block = content[4:end]
    fields = {}
    for line in block.splitlines():
        match = re.match(r"^([a-z\-]+):\s*(.*)$", line)
        if match:
            fields[match.group(1)] = match.group(2).strip()
    return fields, None


def missing_frontmatter_fields(fields: dict):
    return [f for f in REQUIRED_FRONTMATTER if not fields.get(f)]


def read_manifest(root: str):
    path = os.path.join(root, MANIFEST_NAME)
    if not os.path.isfile(path):
        return None
    with open(path, "r", encoding="utf-8") as handle:
        return json.load(handle)


def write_manifest(root: str) -> str:
    manifest = {
        "declared_public_endpoints": DECLARED_PUBLIC_ENDPOINTS,
        "declared_auth_endpoints": DECLARED_AUTH_ENDPOINTS,
        "required_suite_files": REQUIRED_SUITE_FILES,
        "a3_root": DEFAULT_A3_ROOT,
        "suite_dir": "test/load",
    }
    path = os.path.join(root, MANIFEST_NAME)
    with open(path, "w", encoding="utf-8") as handle:
        json.dump(manifest, handle, indent=2)
        handle.write("\n")
    return path


def extract_config_endpoint_keys(config_path: str):
    """Parse the ENDPOINTS object keys from config.js without executing it."""
    with open(config_path, "r", encoding="utf-8") as handle:
        text = handle.read()
    block = re.search(r"export const ENDPOINTS\s*=\s*\{(.*?)\n\};", text, re.DOTALL)
    if not block:
        return None
    keys = re.findall(r"^\s{2}([A-Za-z0-9_]+):\s*\{", block.group(1), re.MULTILINE)
    return keys


def report(ok: bool, lines):
    print(("PASS: " if ok else "FAIL: ") + lines[0])
    for line in lines[1:]:
        print(line)
    return EXIT_PASS if ok else EXIT_FAIL