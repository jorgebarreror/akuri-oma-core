#!/usr/bin/env python3
import argparse
import os
import sys

from history_lib import epic_folders, entries, validate


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--repo", required=True)
    parser.add_argument("--item")
    args = parser.parse_args()

    fails = []
    for epic in epic_folders(args.repo):
        if os.path.isfile(os.path.join(epic, "on-course.md")):
            fails.append(
                "H01: {} is a flat entry; it must live under an epic folder".format(
                    os.path.basename(epic)
                )
            )

    found = entries(args.repo)
    if args.item:
        found = [
            path
            for path in found
            if os.path.basename(path) == args.item
            or os.path.basename(path).startswith(args.item + "-")
        ]
        if not found:
            fails.append("H01: no history entry for {}".format(args.item))

    if not found and not fails:
        print("PASS history (no entries)")
        return 0

    for path in found:
        epic = os.path.basename(os.path.dirname(path))
        fails.extend(validate(path, epic=epic)[0])

    if fails:
        print("FAIL history")
        for fail in fails:
            print("  {}".format(fail))
        return 1

    print("PASS history — {} entr(y/ies) under {} epic(s)".format(len(found), len(set(os.path.basename(os.path.dirname(path)) for path in found))))
    return 0


if __name__ == "__main__":
    sys.exit(main())
