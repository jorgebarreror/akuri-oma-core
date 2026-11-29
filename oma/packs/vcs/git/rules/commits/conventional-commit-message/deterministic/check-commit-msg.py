#!/usr/bin/env python3
"""GATE for rule: conventional-commit-message (git).

Validates a commit message against Conventional Commits 1.0.0. Pure function of the
text: it never rewrites history and never commits.

  --message TEXT   validate the given message
  --file PATH      validate a message file (e.g. .git/COMMIT_EDITMSG)
  --path REPO      validate the last commit message of a repository

Exit: 0 PASS; 1 FAIL (codes G01-G07); 2 invalid entry condition.
"""
import argparse
import re
import subprocess
import sys

TYPES = {"feat", "fix", "refactor", "docs", "test", "perf", "style", "build", "ci", "chore"}
HEADER = re.compile(r"^(?P<type>[a-z]+)(?:\((?P<scope>[^()]+)\))?(?P<bang>!)?:\s(?P<summary>.+)$")
MAX_SUMMARY = 72


def read_message(args):
    if args.message is not None:
        return args.message, ""
    if args.file:
        try:
            return open(args.file, encoding="utf-8").read(), ""
        except OSError as exc:
            return None, f"cannot read {args.file}: {exc}"
    try:
        proc = subprocess.run(
            ["git", "-C", args.path, "log", "-1", "--format=%B"],
            capture_output=True, text=True, check=False,
        )
    except OSError as exc:
        return None, f"cannot run git: {exc}"
    if proc.returncode != 0:
        return None, proc.stderr.strip() or "no commit to read"
    return proc.stdout, ""


def validate(raw):
    lines = [line for line in raw.splitlines() if not line.lstrip().startswith("#")]
    while lines and not lines[0].strip():
        lines.pop(0)
    if not lines:
        return ["G02 empty message"]
    fails = []
    header = lines[0].rstrip()
    match = HEADER.match(header)
    if not match:
        fails.append("G02 malformed header (expected 'type(scope): summary')")
    else:
        if match.group("type") not in TYPES:
            fails.append(f"G01 unknown type '{match.group('type')}'")
        summary = match.group("summary")
        if summary[:1].isupper():
            fails.append("G03 summary must start lowercase")
        if summary.endswith("."):
            fails.append("G04 summary must not end with a period")
        if len(summary) > MAX_SUMMARY:
            fails.append(f"G05 summary is {len(summary)} chars (max {MAX_SUMMARY})")
    if len(lines) > 1 and lines[1].strip():
        fails.append("G07 body must be separated from the header by a blank line")
    text = "\n".join(lines)
    for token in re.findall(r"(?i)breaking[ -]change", text):
        if token != token.upper():
            fails.append("G06 breaking-change token must be uppercase")
            break
    return fails


def main():
    parser = argparse.ArgumentParser()
    source = parser.add_mutually_exclusive_group(required=True)
    source.add_argument("--message")
    source.add_argument("--file")
    source.add_argument("--path")
    parser.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    args = parser.parse_args()

    raw, error = read_message(args)
    if raw is None:
        print(f"FAIL conventional-commit-message\n  {error}")
        return 2
    fails = validate(raw)
    if fails:
        print("FAIL conventional-commit-message")
        for fail in fails:
            print(f"  {fail}")
        return 1
    print("PASS conventional-commit-message")
    return 0


if __name__ == "__main__":
    sys.exit(main())
