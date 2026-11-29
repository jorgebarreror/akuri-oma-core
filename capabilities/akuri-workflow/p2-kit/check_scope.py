#!/usr/bin/env python3
import argparse
import os
import subprocess
import sys

from work_lib import load_story

ALLOWLIST = (".akuri/on-course.md", ".akuri/backlog.md", ".akuri/work/manual/", ".akuri/history/")
NOISE_DIRS = ("__pycache__",)


def _is_noise(path):
    parts = path.replace("\\", "/").split("/")
    return any(part in NOISE_DIRS for part in parts) or path.endswith(".pyc")


def _git(repo, *args):
    try:
        proc = subprocess.run(
            ["git", "-C", repo, *args], capture_output=True, text=True
        )
    except OSError as exc:
        return 127, "", str(exc)
    return proc.returncode, proc.stdout.rstrip(), proc.stderr.strip()


def is_git_work_tree(repo):
    code, out, _ = _git(repo, "rev-parse", "--is-inside-work-tree")
    return code == 0 and out == "true"


def _as_list(value):
    if isinstance(value, list):
        return [item for item in value if isinstance(item, str) and item.strip()]
    if isinstance(value, str) and value.strip():
        return [value.strip()]
    return []


def _under(path, entry):
    entry = entry.strip().rstrip("/")
    if not entry:
        return False
    return path == entry or path.startswith(entry + "/")


def _within(path, entries):
    return any(_under(path, entry) for entry in entries)


def _status_paths(text):
    paths = []
    for line in text.splitlines():
        if not line.strip():
            continue
        status = line[:2]
        rest = line[3:] if len(line) > 3 else ""
        if "D" in status:
            continue
        candidates = rest.split(" -> ", 1) if " -> " in rest else [rest]
        for candidate in candidates:
            candidate = candidate.strip().strip('"')
            if candidate and not _is_noise(candidate):
                paths.append(candidate)
    return paths


def _diff_paths(repo, base):
    paths = []
    warnings = []
    if not base:
        warnings.append("WARN C01 no se pudo comparar con la base (vacía)")
        return paths, warnings
    code, _, _ = _git(repo, "rev-parse", "--verify", "--quiet", base)
    if code != 0:
        warnings.append("WARN C01 no se pudo comparar con la base {}".format(base))
        return paths, warnings
    code, out, _ = _git(
        repo, "diff", "--name-only", "--diff-filter=d", "{}...HEAD".format(base)
    )
    if code != 0:
        warnings.append("WARN C01 no se pudo comparar con la base {}".format(base))
        return paths, warnings
    for line in out.splitlines():
        line = line.strip().strip('"')
        if line and not _is_noise(line):
            paths.append(line)
    return paths, warnings


def _work_prefix(repo):
    code, root, _ = _git(repo, "rev-parse", "--show-toplevel")
    if code != 0 or not root:
        return ""
    rel = os.path.relpath(os.path.abspath(repo), root)
    return "" if rel == "." else rel.replace(os.sep, "/").rstrip("/")


def _normalize(path, prefix):
    if prefix and path.startswith(prefix + "/"):
        return path[len(prefix) + 1:]
    return path


def changed_paths(repo, base):
    diff, warnings = _diff_paths(repo, base)
    code, out, _ = _git(repo, "status", "--porcelain", "-uall")
    status = _status_paths(out) if code == 0 else []
    prefix = _work_prefix(repo)
    seen = []
    for path in diff + status:
        path = _normalize(path, prefix)
        if path not in seen:
            seen.append(path)
    return seen, warnings


def check_scope(repo, frontmatter=None):
    """Return (fails, warnings) for C09 and C01. Never prints."""
    if frontmatter is None:
        path = os.path.join(repo, ".akuri", "on-course.md")
        frontmatter, _body = load_story(path)

    fails = []
    warnings = []

    branch = frontmatter.get("branch")
    branch = branch.strip() if isinstance(branch, str) else ""
    base = frontmatter.get("base")
    base = base.strip() if isinstance(base, str) else ""

    code, current, _ = _git(repo, "rev-parse", "--abbrev-ref", "HEAD")
    current = current.strip() if code == 0 else ""
    if not branch or current != branch:
        fails.append(
            "C09: rama actual {!r} != branch {!r}".format(current, branch or "(vacía)")
        )

    scope = frontmatter.get("scope")
    scope = scope if isinstance(scope, dict) else {}
    paths = _as_list(scope.get("paths"))
    shared = _as_list(scope.get("touches_shared"))

    changed, diff_warnings = changed_paths(repo, base)
    warnings.extend(diff_warnings)
    for path in changed:
        if _within(path, ALLOWLIST) or _within(path, paths) or _within(path, shared):
            continue
        fails.append("C01: {} fuera de alcance".format(path))

    return fails, warnings


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--repo", required=True)
    args = parser.parse_args()

    repo = os.path.abspath(args.repo)
    path = os.path.join(repo, ".akuri", "on-course.md")
    if not os.path.isfile(path):
        print("PASS (sin ficha: nada en curso)")
        return 0

    frontmatter, _body = load_story(path)
    fails, warnings = check_scope(repo, frontmatter)

    for warning in warnings:
        print("  {}".format(warning))
    for fail in fails:
        print("  {}".format(fail))
    if fails:
        print("FAIL on-course (scope)")
        return 1
    print("PASS on-course (scope)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
