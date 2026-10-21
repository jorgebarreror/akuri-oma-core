#!/usr/bin/env python3
"""SHARED HELPERS for the orchestrate-security-investigation tools.

Every single-purpose tool imports this lib for the common contract:
  - exit code: 0 = PASS, 1 = FAIL (finding), 2 = invalid usage
  - finding emission: one line per finding, `SEVERITY|message`
  - JSON inventory read/write for the cross-step context (surface/dependency/secret/threat)
  - safe file walking (respects .gitignore best-effort, skips node_modules/.git/.cache)

Lib is the ONLY shared code the tools import; tools stay single-purpose.
"""

import fnmatch
import json
import os
import re
import sys

EXIT_PASS = 0
EXIT_FAIL = 1
EXIT_USAGE = 2

SEV_CRITICAL = "CRITICAL"
SEV_WARNING = "WARNING"
SEV_INFO = "INFO"

# Paths that are never scanned (bulk, generated, or VCS metadata).
SKIP_DIRS = {".git", "node_modules", ".cache", "__pycache__", ".venv", "dist", "build",
             ".next", "coverage", ".security-investigations", "_archive", "legacy"}
SKIP_EXTS = {".png", ".jpg", ".jpeg", ".gif", ".webp", ".ico", ".svg", ".woff", ".woff2",
             ".ttf", ".eot", ".lockb", ".node", ".pyc", ".gz", ".zip", ".min.js", ".min.css"}
SKIP_GLOBS = {"*.lock", "*.min.js", "*.min.css", "pnpm-lock.yaml", "package-lock.json",
              "yarn.lock", "composer.lock", "go.sum", "*.svg"}


def usage(msg=None):
    if msg:
        print(f"USAGE ERROR: {msg}", file=sys.stderr)
    print(f"USAGE: {os.path.basename(sys.argv[0])} <path>", file=sys.stderr)
    return EXIT_USAGE


def finding(severity, message):
    print(f"{severity}|{message}")
    return EXIT_FAIL if severity == SEV_CRITICAL else EXIT_PASS


def emit(rows):
    """Emit a list of (severity, message) tuples; return overall exit code."""
    worst = EXIT_PASS
    for sev, msg in rows:
        print(f"{sev}|{msg}")
        if sev == SEV_CRITICAL:
            worst = EXIT_FAIL
    return worst


def walk_files(root, globs=None):
    """Yield repo-relative file paths, skipping bulk/generated/VCS dirs."""
    root = os.path.abspath(root)
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
        for fn in filenames:
            if fn in SKIP_DIRS:
                continue
            low = fn.lower()
            if any(low.endswith(ext) for ext in SKIP_EXTS):
                continue
            if any(fnmatch.fnmatch(fn, g) or fnmatch.fnmatch(low, g) for g in SKIP_GLOBS):
                continue
            rel = os.path.relpath(os.path.join(dirpath, fn), root)
            if globs and not any(fnmatch.fnmatch(rel, g) or fnmatch.fnmatch(fn, g) for g in globs):
                continue
            yield rel


def read(path):
    """Read a file as utf-8, tolerating binary/encoding issues."""
    try:
        with open(path, "r", encoding="utf-8", errors="replace") as fh:
            return fh.read()
    except OSError:
        return ""


def save_json(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as fh:
        json.dump(data, fh, indent=2, ensure_ascii=False)


def load_json(path, default=None):
    if not os.path.isfile(path):
        return default
    try:
        with open(path, "r", encoding="utf-8") as fh:
            return json.load(fh)
    except (OSError, ValueError):
        return default


# ── secret patterns (shared by scan-secrets, audit-secret-leak, score-threats) ──

SECRET_PATTERNS = [
    (SEV_CRITICAL, re.compile(r"-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----", re.I), "private key block"),
    (SEV_CRITICAL, re.compile(r'"(type|type_of)":\s*"service_account"', re.I), "service-account JSON"),
    (SEV_CRITICAL, re.compile(r"AIza[0-9A-Za-z_-]{35}", re.I), "Firebase API key (AIza...)"),
    (SEV_CRITICAL, re.compile(r"client_email\s*[:=]\s*['\"]?[a-z0-9._-]+@[a-z0-9.-]+\.iam\.gserviceaccount\.com", re.I),
     "GCP service-account email"),
    (SEV_WARNING, re.compile(r"(?i)(api[_-]?key|secret|token|password|private[_-]?key)\s*[:=]\s*['\"][^'\"]{12,}['\"]"),
     "high-entropy credential assignment"),
    (SEV_WARNING, re.compile(r"google-services\.json", re.I), "google-services.json artifact"),
    (SEV_INFO, re.compile(r"(?i)FIREBASE_(PROJECT_ID|CLIENT_EMAIL|PRIVATE_KEY|STORAGE_BUCKET)\s*="),
     "firebase env variable (verify value is not a literal secret)"),
]


def scan_text(text, path="<input>"):
    """Scan text for secret patterns; return list of (severity, message) tuples."""
    rows = []
    for sev, pat, label in SECRET_PATTERNS:
        for m in pat.finditer(text):
            snippet = m.group(0)
            if len(snippet) > 60:
                snippet = snippet[:57] + "..."
            rows.append((sev, f"{label} in {path}: `{snippet}`"))
            break  # one finding per pattern per file
    return rows


def parse_threat_row(line):
    """Parse a threat-map CSV-ish row: asset|threat|L|I|score|band|detail."""
    parts = [p.strip() for p in line.split("|")]
    if len(parts) < 6:
        return None
    try:
        return {"asset": parts[0], "threat": parts[1], "L": int(parts[2]),
                "I": int(parts[3]), "score": int(parts[4]), "band": parts[5],
                "detail": parts[6] if len(parts) > 6 else ""}
    except ValueError:
        return None


def band_of(score):
    if score >= 16:
        return "Critical"
    if score >= 10:
        return "High"
    if score >= 5:
        return "Medium"
    return "Low"