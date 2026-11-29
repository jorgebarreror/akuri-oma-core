#!/usr/bin/env python3
import argparse
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
CHECKS = {
    "start": "check_story_ready.py",
    "scope": "check_scope.py",
    "done": "check_story_done.py",
    "history": "check_history.py",
    "backlog": "check_backlog.py",
}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--repo", required=True)
    parser.add_argument("action", choices=sorted(CHECKS))
    args = parser.parse_args()

    script = os.path.join(ROOT, CHECKS[args.action])
    return subprocess.call([sys.executable, script, "--repo", args.repo])


if __name__ == "__main__":
    sys.exit(main())
